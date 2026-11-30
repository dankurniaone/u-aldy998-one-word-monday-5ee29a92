// One Word Monday — u-aldy998-one-word-monday-5ee29a92
// The entry is a single word that sums up Monday: "unweekend".
// The weekend is over; what remains is its opposite. One word, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "unweekend";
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
