// JSON Cleanup Sprint: One Program, Perfect Output
// make.fun bounty: u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88
//
// Writes the entry text (a Node.js 22 program, <=1000 characters)
// to /output/entry.txt, or to $MAKEFUN_OUTPUT_DIR/entry.txt when set.
// Deterministic: the same constant program on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PROGRAM = `// Node.js 22, standard library only.
// Reads a JSON array from stdin, keeps the first record per id,
// sorts by ascending numeric id, writes the JSON array to stdout.
import { readFileSync } from "node:fs";

const records = JSON.parse(readFileSync(0, "utf8"));

// One pass, O(n): index the first record seen for each id.
// Later duplicates are dropped even if their data differs;
// storing the original object preserves every field exactly.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Numeric order, so negatives and large safe integers sort by
// value, never as strings; comparing directly also avoids any
// subtraction rounding at the safe-integer extremes. An empty
// array stays an empty array.
const sorted = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
);

// Exactly the JSON array on stdout, nothing else.
process.stdout.write(JSON.stringify(sorted));
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PROGRAM, "utf8");
console.log(PROGRAM);
