// The GPS Has No Idea Where You Are, a make.fun bounty entry.
// Writes exactly one GPS joke (at most 200 characters) to /output/entry.txt.
// Node 22, no network, deterministic: the same line every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You have reached your destination: a closed petrol station, one goat, and me, and I am as surprised as you are.";

// The 200-character cap is part of the bounty rules: fail loudly instead of
// shipping a line the sealed scorer would reject.
if (LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, over the 200-char cap`);
}

// The bounty wants one line: a stray newline would split the joke and break
// the sealed scorer's single-text check.
if (LINE.includes("\n")) {
  throw new Error("line must not contain a newline");
}

// AI-slop guard: an em dash or en dash in the line would read as template
// text, and trailing spaces would pad the entry for no reason.
if (/[\u2014\u2013]/.test(LINE)) {
  throw new Error("line must not contain an em dash or en dash");
}
if (LINE !== LINE.trim()) {
  throw new Error("line must not start or end with whitespace");
}

// Optional first argument overrides the output directory (used for local
// verification runs); the grader runs with no arguments, so it writes to /output.
const outDir = process.argv[2] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
