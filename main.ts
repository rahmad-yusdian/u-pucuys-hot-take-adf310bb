import { mkdirSync, writeFileSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

// One unhedged sentence: a controversial but true take on AI coding agents,
// aimed at a named practice (code review) rather than a vague mood.
const ENTRY =
  "AI coding agents didn't kill code review — they exposed that most reviews were never about correctness, only style.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 199 characters.
if (ENTRY.length < 1 || ENTRY.length > 199 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; the gate needs 1 to 199.`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
