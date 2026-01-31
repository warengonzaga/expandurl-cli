# Contributing to ExpandURL CLI

Thank you for your interest in contributing to ExpandURL CLI! We appreciate your support and contributions.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/YOUR_USERNAME/expandurl-cli.git`
3. Create a new branch from `dev`: `git checkout -b feature/your-feature-name dev`
4. Install dependencies: `pnpm install`

## Development Workflow

### Branch Strategy

- `main` - Production-ready code
- `dev` - Development branch (default for PRs)
- `feature/*` - New features
- `fix/*` - Bug fixes
- `docs/*` - Documentation updates

**Important:** Always submit your pull requests to the `dev` branch, not `main`.

### Making Changes

1. Make your changes in your feature branch
2. Test your changes:
   ```bash
   node bin/expandurl.js <test-url>
   node bin/expandurl.js --help
   node bin/expandurl.js --verbose <test-url>
   ```
3. Ensure your code follows the existing style
4. Commit your changes with clear, descriptive messages

### Commit Convention

We use the [Clean Commit](https://github.com/wgtechlabs/clean-commit) convention:

```
<emoji> <type>: <description>
```

**Types:**
- 📦 `new` - Adding new features, files, or capabilities
- 🔧 `update` - Modifying existing code, refactoring, improvements
- 🗑️ `remove` - Deleting code, files, features, or dependencies
- 🔒 `security` - Security fixes, patches, vulnerability resolutions
- ⚙️ `setup` - Project configs, CI/CD, tooling, build systems
- ☕ `chore` - Maintenance tasks, dependency updates, housekeeping
- 🧪 `test` - Adding, updating, or fixing tests
- 📖 `docs` - Documentation changes and updates

**Example:**
```bash
git commit -m "📦 new: add --sponsor flag to display sponsor information"
git commit -m "🔧 update: improve error handling for invalid URLs"
git commit -m "📖 docs: update README with new examples"
```

### Submitting a Pull Request

1. Push your changes to your fork:
   ```bash
   git push origin feature/your-feature-name
   ```

2. Go to the [original repository](https://github.com/warengonzaga/expandurl-cli)

3. Click "New Pull Request"

4. **Important:** Set the base branch to `dev` (not `main`)

5. Fill in the PR template with:
   - Clear description of changes
   - Related issue number (if applicable)
   - Testing steps
   - Screenshots (if UI changes)

6. Wait for review and address any feedback

## Code Guidelines

- Use meaningful variable and function names
- Keep functions small and focused
- Add comments for complex logic
- Maintain consistency with existing code style
- Use native Node.js modules when possible

## Testing

Before submitting a PR, test with various URL shorteners:

```bash
# Standard shorteners
node bin/expandurl.js https://bit.ly/example
node bin/expandurl.js https://tinyurl.com/example

# Cloudflare-protected (requires playwright)
node bin/expandurl.js https://shorturl.at/example

# Multiple URLs
node bin/expandurl.js https://bit.ly/example https://tinyurl.com/example

# Verbose mode
node bin/expandurl.js --verbose https://bit.ly/example
```

## Project Structure

```
expandurl-cli/
├── bin/
│   └── expandurl.js        # CLI entry point
├── src/
│   ├── cli.js              # CLI configuration and commands
│   ├── expander.js         # URL expansion logic
│   └── utils.js            # Utility functions
├── package.json            # Project metadata
└── README.md               # Documentation
```

## Questions or Issues?

- Open an issue for bugs or feature requests
- Start a discussion for questions or ideas
- Join our community discussions

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (ISC).

---

**Thank you for contributing!** 🙏

Maintained by [Waren Gonzaga](https://warengonzaga.com)
