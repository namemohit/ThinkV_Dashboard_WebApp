#!/usr/bin/env node
// script to ensure Node.js version meets Next.js requirement
const semver = require('semver');
const required = '20.9.0';

if (!semver.satisfies(process.version, `>=${required}`)) {
  console.error(
    `\n\u274C  Unsupported Node.js version: ${process.version}\n` +
    `    This project requires Node.js ${required} or newer (per Next.js docs).\n` +
    `    Please upgrade your Node installation and try again.\n`
  );
  process.exit(1);
}
// if the check passes, just exit normally
