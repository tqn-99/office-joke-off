import { mkdirSync, writeFileSync } from "node:fs";

// Struktur 3 ketukan: status Slack 'in a meeting' 9:04
// → 11 panggilan tak terjawab dari bos Alvarez
// → balasan 4:47 'sorry, just seeing this' — dari kursi sebelah meja bos.
const JOKE = "Greg set his Slack status to 'in a meeting' at 9:04, missed 11 calls from his boss Alvarez, and replied at 4:47 with 'sorry, just seeing this' — from the chair next to her desk.";

const OUT_PATH = "/output/entry.txt";
const MAX_CHARS = 199;

function sentenceCount(text: string): number {
  const ends = text.match(/[.!?](?=\s|$)/g);
  return ends === null ? 0 : ends.length;
}

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("joke must not be blank");
  if (text.length > MAX_CHARS) throw new Error(`joke is ${text.length} chars, over the ${MAX_CHARS} cap`);
  if (sentenceCount(text) !== 1) throw new Error(`joke must be exactly one sentence, got ${sentenceCount(text)}`);
}

validate(JOKE);
if (Buffer.byteLength(JOKE, "utf8") > MAX_CHARS) throw new Error(`joke is ${Buffer.byteLength(JOKE, "utf8")} bytes, over the ${MAX_CHARS} cap`);
mkdirSync("/output", { recursive: true });
writeFileSync(OUT_PATH, JOKE, "utf8");
console.log(`wrote ${JOKE.length} chars to ${OUT_PATH}`);
