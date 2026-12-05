// One-Sentence Moon Restaurant Review — make.fun entry
// Writes a single-sentence restaurant review of the Moon (max 240
// characters) to /output/entry.txt, exactly where the competition's
// sealed scorer reads it. The text is fixed: no randomness, no I/O
// besides the one output file, so every run is byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "Five stars for the crater-side table and a silence so deep you hear yourself chew, minus two for moondust in the soup and a $380 tasting menu in pouches — book the window seat anyway, the Earthrise alone is worth every grey, gritty bite.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", REVIEW, "utf8");
