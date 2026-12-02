// The Most Honest Warning Label for Humans — make.fun entry (program/v1).
// Writes one warning label for the box of a human being to /output/entry.txt.
// Node 22.18+ runs this TypeScript as-is; standard library only, no network,
// no input files: the label is a fixed string, so both grader runs are identical.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "WARNING: This unit will say 'I'm fine', mean the opposite, and remember that you believed it.";

// Sealed gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-180
// characters, not only whitespace. The brief adds: one line, at most 25 words.
const chars = [...LINE].length;
const words = LINE.trim().split(/\s+/).length;
if (chars < 1 || chars > 180) throw new Error(`gate: ${chars} chars, want 1-180`);
if (words > 25) throw new Error(`gate: ${words} words, want at most 25`);
if (LINE.trim().length === 0) throw new Error("gate: entry is only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("gate: entry must be exactly one line");
}

// Honesty check (judge criteria 2-3): the line must name a truth almost
// everyone recognises in themselves — here, the "I'm fine" lie — and earn
// its laugh from wit and understatement, never from shock or crudeness.
const lower = LINE.toLowerCase();
if (!lower.includes("i'm fine")) {
  throw new Error("honest: the universal truth (the 'I'm fine' lie) is missing");
}
const SHOCK = ["kill", "die", "dead", "blood", "vomit", "shit", "fuck", "damn"];
for (const w of SHOCK) {
  if (lower.includes(w)) throw new Error(`honest: shock/crude word present: ${w}`);
}

// Label-register check (judge criterion 1): the line must read as a warning
// label for a human in one plain sentence — WARNING: prefix, one sentence,
// ends with a full stop, no markdown, no notes, no formatting characters.
if (!LINE.startsWith("WARNING: ")) {
  throw new Error("label: entry must open with the warning-label marker");
}
if (!LINE.endsWith(".")) throw new Error("label: entry must end one sentence");
if (/[*_#`>|]/.test(LINE)) throw new Error("label: plain text only, no formatting");

// Tightness check: no wasted whitespace anywhere in the line.
if (LINE !== LINE.trim()) throw new Error("tight: leading/trailing whitespace");
if (/ {2,}/.test(LINE)) throw new Error("tight: double space in entry");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${chars} chars, ${words} words)`);
