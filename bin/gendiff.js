#!/usr/bin/env node
import { parseArgs } from "node:util";
import gendiff from "../src/index.js";
const helpText = `Usage: gendiff [options] <filepath1> <filepath2>

Compares two configuration files and shows a difference.

Options:
  -V, --version        output the version number
  -f, --format <type>  output format
  -h, --help           display help for command`;

const { values, positionals } = parseArgs({
  options: {
    help: { type: "boolean", short: "h" },
    version: { type: "boolean", short: "V" },
    format: { type: "string", short: "f" },
  },
  allowPositionals: true,
});

const [filepath1, filepath2] = positionals;
gendiff(filepath1, filepath2, values.format);

if (values.help) {
  console.log(helpText);
  process.exit(0);
}
if (values.version) {
  console.log("gendiff version 1.0.0");
  process.exit(0);
}
if (values.format) {
  console.log(`Output format set to: ${values.format}`);
}
