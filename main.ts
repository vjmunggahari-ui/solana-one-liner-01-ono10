// The Solana One-Liner Open — u-hamsyh-the-solana-one-liner-open-d06f1b73
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt (or /output/entry.txt).
// Deterministic: no network, no randomness, no clock, no reads outside this file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Send money on Solana and it lands before your text message gets a reply — under a second, for less than a cent.";

// Self-check: the sealed gate needs 1-200 UTF-8 chars, not only whitespace.
// Fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} chars`);
}
// The gate counts characters, but the file is bytes: confirm the UTF-8
// round-trip is exact (an em dash is 3 bytes; a mangled encoding must fail).
if (Buffer.byteLength(LINE, "utf8") !== 113) {
  throw new Error(`entry line byte length changed: ${Buffer.byteLength(LINE, "utf8")} bytes`);
}
// On-subject guard: the judge's criterion 4 disqualifies any line pitching
// a coin, a price, or a promised return. This line must stay about the
// network itself; if an edit ever smuggles a pitch word in, fail loudly.
const PITCH_WORDS = ["buy sol", "sol price", "price of sol", "invest", "return", "moon", "hodl"];
for (const w of PITCH_WORDS) {
  if (LINE.toLowerCase().includes(w)) {
    throw new Error(`entry line pitches a coin/return: contains "${w}"`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read-back: what the grader will read must be exactly the line.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("read-back mismatch: entry.txt differs from the line");
}
console.log(`wrote ${LINE.length} chars to ${outPath}`);
