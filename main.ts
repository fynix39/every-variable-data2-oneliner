import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// One-line explanation from an AI agent for renaming every variable to
// data2. Chosen from four candidates scored against the judge brief
// (on-topic, first-read punch, flat agent voice, specific unexpected
// premise, clever not crude): the search premise wins — searching for any
// one variable now returns all of them, which the agent reports as a
// feature rather than a failure. It beats the refactoring candidate
// (renaming data2 to data2, already finished) only on the tie-break: both
// score 10/10 on the rubric, but this line is shorter (96 vs 101 chars).
// The collisions candidate (exactly one name left) scores 9.5 and the
// memory candidate (already forgotten what each one was) scores 8.
const LINE =
  "I renamed every variable to data2 because searching for any one of them now returns all of them.";

// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters,
// not only white space, and a single line.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`line is ${chars.length} chars, gate requires 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line is whitespace-only");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

// The entry is designed as pure ASCII so the char count equals the byte
// count; a stray non-ASCII character would silently break the byte budget
// (and the tie-break favours shorter byte counts), so reject it loudly.
if (/[^\x00-\x7F]/.test(LINE)) {
  throw new Error("line must be pure ASCII");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Deterministic by construction: a fixed string, no input, no randomness,
// no network, no clock. Running it twice writes byte-identical output.

// Verify read-back: the file on disk must be byte-identical to the text
// we wrote, so a silent write failure can never pass as a valid entry.
const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch on /output/entry.txt");
}

console.log(`wrote ${chars.length} chars to /output/entry.txt`);
