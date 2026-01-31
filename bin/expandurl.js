#!/usr/bin/env node
const program = require('../src/cli');

program.parseAsync(process.argv).catch((error) => {
  console.error(`Unexpected error: ${error.message}`);
  process.exitCode = 1;
});
