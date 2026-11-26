// The One-Liner Groan-Off — make.fun entry
// Writes one original dad joke (a single line, at most 140 characters)
// to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I assembled my bookshelf without instructions — now it's leaning, wobbling, and deeply shelf-conscious.";

// Why this line: a classic dad setup (flat-pack furniture, instructions
// ignored on principle) builds in two quick physical beats — leaning,
// wobbling — so the final word lands as the punchline: the shelf is not
// just badly built, it is "shelf-conscious" about it. The pun is the last
// word, nothing follows it to soften the groan, and the whole joke can be
// said out loud in one breath at a dinner table.

// The gate allows 1 to 140 characters of UTF-8 text, not only whitespace,
// on a single line.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Line is ${LINE.length} characters; the gate needs 1-140.`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("Line must be a single line with no line breaks.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to /output/entry.txt`);
