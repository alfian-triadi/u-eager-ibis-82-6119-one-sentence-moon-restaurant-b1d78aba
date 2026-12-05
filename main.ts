// One-Sentence Moon Restaurant Review — make.fun entry
// Writes a single-sentence restaurant review of the Moon (max 240
// characters) to /output/entry.txt, exactly where the competition's
// sealed scorer reads it. The text is fixed: no randomness, no I/O
// besides the one output file, so every run is byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars for the crater-side table and a silence so deep you hear yourself chew, minus two for moondust in the soup and a $380 tasting menu in pouches — book the window seat anyway, the Earthrise alone is worth every grey, gritty bite.";

// Entry: one sentence (237 chars) covering all five required beats —
// verdict (five stars / minus two), complaint (moondust in the soup,
// $380 tasting menu in pouches), recommendation (book the window seat),
// atmosphere (crater-side table, deep silence, Earthrise), bill ($380).
// The format gate below enforces the competition's rules before writing.
const SENTENCE_COUNT = 1;

mkdirSync("/output", { recursive: true });

// Format gate: exactly one sentence, at most 240 characters, one
// terminal full stop. Throws instead of writing a non-conforming entry.
const sentences = REVIEW.split(/(?<=[.!?])\s+/).filter(Boolean);
if (sentences.length !== SENTENCE_COUNT) {
  throw new Error(`expected ${SENTENCE_COUNT} sentence, got ${sentences.length}`);
}
if (REVIEW.length > 240) {
  throw new Error(`review is ${REVIEW.length} chars, over the 240 limit`);
}
if (!REVIEW.endsWith(".")) {
  throw new Error("review must end with a full stop");
}
writeFileSync("/output/entry.txt", REVIEW, "utf8");
