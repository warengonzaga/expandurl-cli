# GitHub Copilot Instructions

## Project Context

You are working on **ExpandURL CLI**, a Node.js command-line tool that expands shortened URLs to their final destination, with support for Cloudflare-protected shorteners.

## Core Principles

1. **Native First** - Always prefer built-in Node.js modules over external packages
2. **Minimal Dependencies** - Avoid adding new npm packages unless absolutely necessary
3. **Clean & Simple** - Write clear, maintainable code with descriptive names
4. **Consistent Style** - Follow existing patterns in the codebase

## Commit Convention

Use [Clean Commit](https://github.com/wgtechlabs/clean-commit):

```
<emoji> <type>: <description>
```

Examples:
- `📦 new: add clipboard copy feature`
- `🔧 update: improve error messages`
- `📖 docs: update installation instructions`

## Code Standards

### Import Order
```javascript
// 1. Native Node.js modules
const https = require('https');
const http = require('http');

// 2. External packages
const chalk = require('chalk');
const { Command } = require('commander');

// 3. Local modules
const { expandUrl } = require('./expander');
```

### Error Handling
```javascript
// Provide context in error messages
throw new Error(`Could not resolve host for ${url}. The short URL may be dead.`);

// Handle specific error codes
if (error.code === 'ENOTFOUND') {
  // handle network errors
}
```

### CLI Output
```javascript
// Use consistent color scheme
console.log(`${chalk.cyan(inputUrl)} → ${chalk.green(outputUrl)}`);
console.error(`${chalk.cyan(inputUrl)} → ${chalk.red('Error:')} ${message}`);
console.log(`${chalk.gray('(metadata)')}`);
```

## Architecture

### File Responsibilities

- **bin/expandurl.js** - CLI entry point (minimal, delegates to src/cli.js)
- **src/cli.js** - Commander.js configuration, option parsing, output formatting
- **src/expander.js** - Core URL expansion logic with native HTTP/HTTPS
- **src/utils.js** - Utility functions (URL normalization, etc.)

### URL Expansion Flow

1. Try native Node.js HTTP/HTTPS request (GET method)
2. Follow redirects manually with full control
3. If 403 detected (Cloudflare), fallback to Playwright browser automation
4. Return final URL with metadata (redirects count, status code)

## Dependencies

### Core (Required)
- `commander` - CLI framework
- `chalk` - Terminal colors
- `figlet` - ASCII art

### Optional
- `playwright-core` - Browser for Cloudflare bypass

### Removed
- ~~`axios`~~ - Use native `http`/`https` instead

## Common Patterns

### Adding CLI Options
```javascript
.option('-x, --example <value>', 'Description of option')
.action(async (urls, options) => {
  if (options.example) {
    // handle option
  }
});
```

### URL Validation
```javascript
const { normalizeUrl } = require('./utils');
const normalized = normalizeUrl(input);
if (!normalized) {
  throw new Error(`Invalid URL: ${input}`);
}
```

### Multiple URL Processing
```javascript
const results = await Promise.allSettled(
  urls.map(async (url) => {
    return expandUrl(url, options);
  })
);
```

## Branch Workflow

- **main** - Production releases only
- **dev** - Active development (default PR target)
- **feature/*** - New features
- **fix/*** - Bug fixes

**Important:** Never suggest PRs to `main`, always to `dev`

## Testing Checklist

Before suggesting code changes, ensure:

- [ ] Works with standard shorteners (bit.ly, tinyurl.com)
- [ ] Works with Cloudflare-protected URLs (shorturl.at)
- [ ] Handles multiple URLs correctly
- [ ] Error messages are helpful and contextual
- [ ] Color scheme is consistent
- [ ] No new dependencies added (unless justified)
- [ ] Help text updated if new options added

## What NOT to Do

❌ Don't add npm packages without asking
❌ Don't use axios (we removed it)
❌ Don't hard-code URLs/values from package.json
❌ Don't remove Cloudflare bypass capability
❌ Don't break existing CLI interface
❌ Don't suggest PRs to main branch

## Helpful Context

- Author: Waren Gonzaga
- Repository: https://github.com/warengonzaga/expandurl-cli
- Package Manager: pnpm
- Node.js: Uses native modules for HTTP requests
- Optional Browser: Playwright for protected URLs

## Quick Commands

```bash
# Run CLI
node bin/expandurl.js <url>

# Verbose output
node bin/expandurl.js --verbose <url>

# Help
node bin/expandurl.js --help

# Sponsor info
node bin/expandurl.js --sponsor

# Install deps
pnpm install

# Install Playwright browsers
npx playwright install chromium
```

---

For more details, see [AGENTS.md](../AGENTS.md) and [CONTRIBUTING.md](../CONTRIBUTING.md)
