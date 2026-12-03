// The Easiest Bounty in the World — one word, and nothing else.
//
// The word: "sonder" — the sudden realisation that every stranger
// passing you on the street is living a life as vivid and complex
// as your own. It lands in one breath, carries a whole ache of
// beauty and strangeness, needs no explanation, and is not the
// obvious first word anyone reaches for. It stands alone.
//
// The program writes exactly that one word to /output/entry.txt:
// UTF-8, a single line, 6 characters, inside the gate's 1–280 range.
// No network, no randomness, no arguments — two runs produce
// byte-identical output, every time.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "sonder";
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = "/output/entry.txt";

main();

function main(): void {
  // Gate check, mirroring RULES.txt: UTF-8 text of 1 to 280
  // characters, not only white space, exactly one word.
  if (WORD.length < 1 || WORD.length > 280) {
    throw new Error(`word length ${WORD.length} outside gate 1-280`);
  }
  if (/\s/.test(WORD)) {
    throw new Error("word must contain no whitespace");
  }
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, WORD, "utf8");
}
