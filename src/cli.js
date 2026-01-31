const { Command } = require('commander');
const chalk = require('chalk');
const figlet = require('figlet');
const { expandUrl, DEFAULT_MAX_REDIRECTS, DEFAULT_TIMEOUT_MS } = require('./expander');
const { normalizeUrl } = require('./utils');
const { version, author, repository } = require('../package.json');

const program = new Command();
const banner = chalk.cyan(figlet.textSync('ExpandURL', { font: 'Nancyj-Fancy' }));

program
  .name('expandurl')
  .description('Expand shortened URLs to their final destination')
  .addHelpText('beforeAll', `${banner}\n`)
  .version(version)
  .addHelpText('after', `\n${chalk.bold('Author:')} ${chalk.cyan(author)} ${chalk.gray('·')} ${chalk.blue.underline('https://warengonzaga.com')}\n${chalk.bold('Contribute:')} ${chalk.blue.underline(repository.url.replace('git+', '').replace('.git', ''))}\n${chalk.bold('Sponsor:')} ${chalk.magenta.underline('https://github.com/sponsors/warengonzaga')}`)
  .argument('[url...]', 'Shortened URL(s) to expand')
  .option('-t, --timeout <ms>', 'Request timeout in milliseconds', String(DEFAULT_TIMEOUT_MS))
  .option('-m, --max-redirects <count>', 'Maximum number of redirects to follow', String(DEFAULT_MAX_REDIRECTS))
  .option('-s, --sponsor', 'Show sponsor information')
  .option('-v, --verbose', 'Show redirect count and status')
  .showHelpAfterError()
  .action(async (urls, options) => {
    // Handle sponsor flag
    if (options.sponsor) {
      console.log(`\n${chalk.bold('💜 Sponsor ExpandURL CLI')}`);
      console.log(`\n${chalk.gray('Support the development of this project:')}`);
      console.log(`${chalk.magenta.underline('https://github.com/sponsors/warengonzaga')}\n`);
      return;
    }

    // Require URLs if not showing sponsor info
    if (!urls || urls.length === 0) {
      console.error(chalk.red('Error: No URLs provided'));
      program.help();
    }

    const timeout = Number.parseInt(options.timeout, 10);
    const maxRedirects = Number.parseInt(options.maxRedirects, 10);

    if (!Number.isInteger(timeout) || timeout <= 0) {
      console.error('Timeout must be a positive integer.');
      process.exitCode = 1;
      return;
    }

    if (!Number.isInteger(maxRedirects) || maxRedirects < 0) {
      console.error('Max redirects must be 0 or a positive integer.');
      process.exitCode = 1;
      return;
    }

    const results = await Promise.allSettled(
      urls.map(async (input) => {
        const normalized = normalizeUrl(input);
        if (!normalized) {
          throw new Error(`Invalid URL: ${input}`);
        }
        return expandUrl(normalized, { timeout, maxRedirects });
      })
    );

    results.forEach((result, index) => {
      const originalInput = urls[index];
      if (result.status === 'fulfilled') {
        const { expanded, redirects, status } = result.value;
        if (options.verbose) {
          console.log(`${chalk.cyan(originalInput)} → ${chalk.green(expanded)} ${chalk.gray(`(status: ${status}, redirects: ${redirects})`)}`);
        } else {
          console.log(`${chalk.cyan(originalInput)} → ${chalk.green(expanded)}`);
        }
      } else {
        console.error(`${chalk.cyan(originalInput)} → ${chalk.red('Error:')} ${result.reason.message}`);
        process.exitCode = 1;
      }
    });
  });

module.exports = program;
