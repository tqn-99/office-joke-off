// office-joke-off — The One-Sentence Office Joke-Off (make.fun)
// Writes one original office-life joke, exactly one sentence under
// 200 characters, to /output/entry.txt for the house judge.
//
// The joke: a standup ritual ("no blockers") colliding with a deploy
// that has been broken for days. Specific, relatable, one breath.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "Our standup is fifteen minutes of nine people saying 'no blockers' while the deploy has been red since Tuesday.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function sentenceCount(text: string): number {
  // A sentence ends on ., ! or ? followed by end-of-text or whitespace.
  const ends = text.match(/[.!?](?=\s|$)/g);
  return ends === null ? 0 : ends.length;
}

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("joke must not be blank");
  }
  if (text.length > MAX_CHARS) {
    throw new Error(`joke is ${text.length} chars, over the ${MAX_CHARS} cap`);
  }
  if (sentenceCount(text) !== 1) {
    throw new Error(`joke must be exactly one sentence, got ${sentenceCount(text)}`);
  }
}

validate(JOKE);

// Byte gate: the output file must hold exactly the joke, so its UTF-8 byte
// count must equal the joke's byte count and stay within the cap.
if (Buffer.byteLength(JOKE, "utf8") > MAX_CHARS) {
  throw new Error(`joke is ${Buffer.byteLength(JOKE, "utf8")} bytes, over the ${MAX_CHARS} cap`);
}
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${OUT_PATH}`);
