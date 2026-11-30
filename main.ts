// Entry program for make.fun "Cat Hotel Review: One Line, No Mercy".
// Writes a single one-line cat hotel review to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Zero stars. Breakfast is yesterday's kibble with a mint on it, the bed comes with a snoring human, and checkout is a carrier, a car, and a man in gloves.";

// The bounty gate only accepts UTF-8 text of 1 to 159 characters,
// and the text must not be only white space.
if (ENTRY.length < 1 || ENTRY.length > 159) {
  throw new Error(`entry must be 1-159 characters, got ${ENTRY.length}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only white space");
}

// One line only: the review is a single line, no line breaks allowed.
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} characters to /output/entry.txt`);
