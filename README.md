# expandurl-cli

CLI tool to expand shortened URLs to their final destination.

## Installation

```bash
pnpm add -g expandurl-cli
```

If you prefer npm:

```bash
npm install -g expandurl-cli
```

## Usage

```bash
expandurl https://bit.ly/example
```

Expand multiple URLs:

```bash
expandurl https://bit.ly/example https://tinyurl.com/example
```

Verbose output with status and redirect count:

```bash
expandurl -v https://bit.ly/example
```

## Options

- `-t, --timeout <ms>`: Request timeout in milliseconds (default: 10000)
- `-m, --max-redirects <count>`: Maximum redirects to follow (default: 10)
- `-v, --verbose`: Show status code and redirect count

## Notes

- Works with most URL shorteners by following HTTP redirects.
- Uses HEAD requests for efficiency, falls back to GET when needed.
- For Cloudflare-protected shorteners (like shorturl.at), automatically uses a headless browser (requires playwright-core).
- To enable browser fallback for protected URLs, install: `pnpm install && npx playwright install chromium`
