// One Emoji, One Dream Vacation — make.fun entry.
//
// The dream vacation, in a single emoji: a desert island in the tropics.
// This program writes that one emoji to /output/entry.txt, where the
// sealed scorer reads it (UTF-8 text, 1 to 8 characters).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: exactly one emoji, nothing else.
const DREAM_VACATION = "🏝️";

// Validate the entry before writing it: the scorer accepts UTF-8 text of
// 1 to 8 characters, not only white space. Count code points, not UTF-16
// code units, so the emoji plus its variation selector counts as 2.
const codePoints = [...DREAM_VACATION];
if (codePoints.length < 1 || codePoints.length > 8) {
  throw new Error(
    `Invalid entry: expected 1-8 characters, got ${codePoints.length}`,
  );
}
if (DREAM_VACATION.trim().length === 0) {
  throw new Error("Invalid entry: entry must not be only white space");
}
console.log(
  `Entry validated: ${JSON.stringify(DREAM_VACATION)} (${codePoints.length} characters)`,
);

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, DREAM_VACATION, "utf8");
console.log(`Wrote dream vacation emoji to ${outPath}`);
