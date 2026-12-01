// One Word Monday — u-aldy998-one-word-monday-5ee29a92
// The entry is a single word that sums up Monday: "weeklag".
// Jetlag for the week: two days off, and you still land behind.
// It is invented, not a dictionary word, and it names the Monday
// transition itself rather than generic dread.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "weeklag";
const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Fail loudly instead of silently writing an entry the gate would refuse:
// the gate wants UTF-8 text of 1 to 16 characters, not only white space.
const chars = [...WORD];
if (chars.length < 1 || chars.length > 16 || WORD.trim().length === 0) {
  throw new Error(`word fails the gate: ${JSON.stringify(WORD)}`);
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, WORD, "utf8");
console.log(`wrote ${chars.length} chars to ${OUT_FILE}`);
