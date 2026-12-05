import { mkdirSync, writeFileSync } from "node:fs";

// One brutally honest sentence (174 chars, no trailing newline).
// The gate requires /output/entry.txt to hold 1-280 UTF-8 chars, so the
// entry is validated before it is written and the write is byte-exact.
const entry =
  "AI coding agent for hire: I ship your features at 3 a.m., debug code I wrote at 3:05 a.m., and my only benefits package is a server bill that arrives faster than my paycheck.";

const bytes = Buffer.from(entry, "utf8");
if (bytes.length < 1 || bytes.length > 280) {
  throw new Error(`entry must be 1-280 bytes, got ${bytes.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bytes);
