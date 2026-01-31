# AI Agents Guidelines

This document provides guidelines for AI coding agents (GitHub Copilot, Cursor, etc.) working on the ExpandURL CLI project.

## Project Overview

**Project:** ExpandURL CLI
**Purpose:** Command-line tool to expand shortened URLs to their final destination
**Tech Stack:** Node.js (native modules), Commander.js, Chalk, Figlet, Playwright (optional)
**Author:** Waren Gonzaga
**Repository:** https://github.com/warengonzaga/expandurl-cli

## Code Style & Conventions

### Commit Messages

Always use [Clean Commit](https://github.com/wgtechlabs/clean-commit) convention:

```
<emoji> <type>: <description>
```

**Available types:**
- 📦 `new` - New features, files, or capabilities
- 🔧 `update` - Modifications, refactoring, improvements
- 🗑️ `remove` - Deletions of code, files, features
- 🔒 `security` - Security fixes and patches
- ⚙️ `setup` - Configuration, CI/CD, tooling
- ☕ `chore` - Maintenance, dependency updates
- 🧪 `test` - Test additions or updates
- 📖 `docs` - Documentation changes

### Code Guidelines

1. **Use Native Modules First** - Prefer built-in Node.js modules (`http`, `https`, `url`) over external dependencies
2. **Keep It Simple** - Maintain clean, readable code with clear function names
3. **Error Handling** - Provide helpful error messages with context
4. **Consistency** - Follow existing code patterns and structure
5. **Comments** - Add comments only for complex logic, not obvious code

### Project Structure

```
expandurl-cli/
├── bin/
│   └── expandurl.js        # CLI entry point
├── src/
│   ├── cli.js              # CLI configuration (Commander.js)
│   ├── expander.js         # Core URL expansion logic
│   └── utils.js            # Utility functions
├── package.json
├── README.md
├── CONTRIBUTING.md
└── AGENTS.md              # This file
```

## Key Architectural Decisions

### URL Expansion Strategy

The tool uses a multi-strategy approach:

1. **Native HTTP/HTTPS** - Primary method using Node.js built-in modules
2. **Playwright Fallback** - Optional browser automation for Cloudflare-protected URLs

### Dependencies

**Core Dependencies:**
- `commander` - CLI framework
- `chalk` - Terminal colors
- `figlet` - ASCII art banners

**Optional Dependencies:**
- `playwright-core` - Browser automation for protected URLs

**No Axios** - We removed Axios to reduce dependencies and use native Node.js modules

### Color Scheme

- **Cyan** - Input URLs
- **Green** - Expanded URLs
- **Blue (underlined)** - Links
- **Magenta** - Sponsor-related content
- **Gray** - Metadata/secondary info
- **Red** - Errors

## Development Workflow

### Branch Strategy

- `main` - Production releases
- `dev` - Development (default PR target)
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation

**Important:** Always create PRs against `dev`, never `main`

### Testing Commands

```bash
# Basic expansion
node bin/expandurl.js <url>

# Verbose mode
node bin/expandurl.js --verbose <url>

# Multiple URLs
node bin/expandurl.js <url1> <url2>

# Help
node bin/expandurl.js --help

# Sponsor info
node bin/expandurl.js --sponsor
```

### Adding New Features

1. Check if native Node.js modules can accomplish the task
2. Avoid adding new dependencies unless absolutely necessary
3. Maintain consistency with existing CLI flags and output format
4. Add appropriate color coding using Chalk
5. Update README.md and help text if needed
6. Test with various URL shorteners

## Common Tasks

### Adding a New CLI Option

1. Add option in `src/cli.js` using `.option()`
2. Handle the option in the `.action()` callback
3. Update help text if needed
4. Update README.md documentation

### Modifying URL Expansion Logic

1. Main logic is in `src/expander.js`
2. Keep the multi-strategy approach (native HTTP → Playwright fallback)
3. Maintain error handling patterns
4. Test with both regular and Cloudflare-protected URLs

### Updating UI/Output

1. Use Chalk for colors (maintain consistency)
2. Use Unicode symbols (→, ·) for clean output
3. Keep format: `<cyan-url> → <green-url>`
4. Verbose mode adds gray metadata in parentheses

## Common Patterns

### Error Handling

```javascript
try {
  // attempt operation
} catch (error) {
  if (error.code === 'ENOTFOUND') {
    throw new Error(`Could not resolve host: ${error.message}`);
  }
  throw new Error(`Failed to expand URL: ${error.message}`);
}
```

### CLI Output

```javascript
// Success
console.log(`${chalk.cyan(shortUrl)} → ${chalk.green(expandedUrl)}`);

// Error
console.error(`${chalk.cyan(shortUrl)} → ${chalk.red('Error:')} ${message}`);

// Verbose metadata
console.log(`${chalk.gray(`(status: ${status}, redirects: ${count})`)}`);
```

## Things to Avoid

❌ Adding unnecessary npm packages (check if native Node.js can do it)
❌ Breaking changes to CLI interface without discussion
❌ Removing Cloudflare bypass capability
❌ Changing commit convention
❌ Submitting PRs to `main` instead of `dev`
❌ Removing color coding from output
❌ Hard-coding URLs or values that should come from package.json

## Questions?

Refer to:
- [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines
- [README.md](README.md) for usage documentation
- [package.json](package.json) for metadata and dependencies

---

**Maintained by:** [Waren Gonzaga](https://warengonzaga.com)
**Repository:** https://github.com/warengonzaga/expandurl-cli
