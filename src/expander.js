const https = require('https');
const http = require('http');
const { URL } = require('url');

const DEFAULT_MAX_REDIRECTS = 10;
const DEFAULT_TIMEOUT_MS = 10000;

function resolveFinalUrl(responseUrl, location) {
  try {
    return new URL(location, responseUrl).toString();
  } catch {
    return null;
  }
}

// Native Node.js solution for following redirects with full control
function expandWithNativeHttp(targetUrl, maxRedirects, timeout) {
  return new Promise((resolve, reject) => {
    let redirectCount = 0;
    let currentUrl = targetUrl;

    function makeRequest(url) {
      const parsedUrl = new URL(url);
      const client = parsedUrl.protocol === 'https:' ? https : http;

      const options = {
        method: 'GET',
        headers: {
          'User-Agent':
            'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
          Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
          'Accept-Language': 'en-US,en;q=0.9',
        },
        timeout,
      };

      const req = client.request(url, options, (res) => {
        // Check if it's a redirect
        if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
          if (redirectCount >= maxRedirects) {
            return reject(new Error(`Too many redirects (>${maxRedirects})`));
          }

          const nextUrl = resolveFinalUrl(url, res.headers.location);
          if (!nextUrl) {
            return reject(new Error(`Invalid redirect location from ${url}`));
          }

          redirectCount++;
          currentUrl = nextUrl;

          // Consume response data to free up memory
          res.resume();

          // Follow the redirect
          makeRequest(nextUrl);
        } else {
          // Final URL reached
          res.resume(); // Consume response
          resolve({
            finalUrl: currentUrl,
            redirects: redirectCount,
            status: res.statusCode,
          });
        }
      });

      req.on('error', (error) => {
        reject(error);
      });

      req.on('timeout', () => {
        req.destroy();
        reject(new Error(`Request timed out after ${timeout}ms`));
      });

      req.end();
    }

    makeRequest(currentUrl);
  });
}

// Playwright fallback for Cloudflare/JS-protected shorteners (optional dependency)
async function expandWithBrowser(targetUrl, timeout) {
  let playwright;
  try {
    playwright = require('playwright-core');
  } catch (err) {
    throw new Error(
      'Playwright is not installed. For URLs protected by Cloudflare, install with: pnpm add playwright-core && npx playwright install chromium'
    );
  }

  let browser;
  try {
    browser = await playwright.chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent:
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    });
    const page = await context.newPage();

    await page.goto(targetUrl, { waitUntil: 'networkidle', timeout });
    const finalUrl = page.url();

    await browser.close();
    return finalUrl;
  } catch (error) {
    if (browser) await browser.close();
    throw new Error(`Browser navigation failed: ${error.message}`);
  }
}

async function expandUrl(url, options = {}) {
  const maxRedirects = Number.isInteger(options.maxRedirects)
    ? options.maxRedirects
    : DEFAULT_MAX_REDIRECTS;
  const timeout = Number.isInteger(options.timeout)
    ? options.timeout
    : DEFAULT_TIMEOUT_MS;

  const startUrl = url.toString();

  // Strategy: Use native Node.js HTTP/HTTPS with full redirect control
  try {
    const result = await expandWithNativeHttp(startUrl, maxRedirects, timeout);

    // If we hit a 403 (likely Cloudflare), try browser fallback
    if (result.status === 403 && result.finalUrl === startUrl) {
      try {
        const browserUrl = await expandWithBrowser(startUrl, timeout * 3);
        return {
          original: startUrl,
          expanded: browserUrl,
          redirects: 1,
          status: 200,
        };
      } catch (browserError) {
        // If browser fallback fails, return original 403 result (no console log needed)
      }
    }

    return {
      original: startUrl,
      expanded: result.finalUrl,
      redirects: result.redirects,
      status: result.status,
    };
  } catch (error) {
    if (error.message && error.message.includes('timed out')) {
      throw new Error(`Request timed out after ${timeout}ms`);
    }
    if (error.code === 'ENOTFOUND') {
      throw new Error(
        `Could not resolve host for ${startUrl}. The short URL may be dead. (${error.message})`
      );
    }
    throw new Error(`Failed to expand URL: ${error.message}`);
  }
}

module.exports = {
  expandUrl,
  DEFAULT_MAX_REDIRECTS,
  DEFAULT_TIMEOUT_MS,
};
