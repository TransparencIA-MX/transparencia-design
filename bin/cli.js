#!/usr/bin/env node

/**
 * transparencia-design CLI
 *
 * Usage:
 *   npx transparencia-design init   # drops design.md into the current directory
 *   npx transparencia-design print  # prints design.md to stdout
 */

const fs = require("node:fs");
const path = require("node:path");

const SPEC_PATH = path.resolve(__dirname, "..", "design.md");
const [, , cmd] = process.argv;

function readSpec() {
  if (!fs.existsSync(SPEC_PATH)) {
    console.error("design.md not found in package. Reinstall transparencia-design.");
    process.exit(1);
  }
  return fs.readFileSync(SPEC_PATH, "utf8");
}

function init() {
  const dest = path.resolve(process.cwd(), "design.md");
  if (fs.existsSync(dest)) {
    console.error("design.md already exists in this directory. Remove or rename it first.");
    process.exit(1);
  }
  fs.writeFileSync(dest, readSpec());
  console.log(`Wrote ${dest}`);
  console.log("Commit it, then point your AI tooling at the file.");
}

function print() {
  process.stdout.write(readSpec());
}

function help() {
  console.log(`transparencia-design

Usage:
  npx transparencia-design init    Drop design.md into the current directory
  npx transparencia-design print   Print design.md to stdout
  npx transparencia-design help    Show this message
`);
}

switch (cmd) {
  case "init":
    init();
    break;
  case "print":
    print();
    break;
  case "help":
  case "--help":
  case "-h":
  case undefined:
    help();
    break;
  default:
    console.error(`Unknown command: ${cmd}`);
    help();
    process.exit(1);
}
