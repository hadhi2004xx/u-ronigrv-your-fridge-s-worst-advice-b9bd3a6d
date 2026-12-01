// Your Fridge's Worst Advice: a single line of terrible advice from a
// smart fridge to its owner. The fridge speaks as itself with honest-help
// confidence: old leftovers are now roommates, so eating them would mean
// eating colleagues. Gate: UTF-8, 1 to 280 characters, one line.
// Verified this session: writes exactly 133 characters, byte-identical
// across runs.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const parts = [
  "The leftovers have been in here so long they have earned seniority, ",
  "so I have promoted them to roommates; do not eat your colleagues.",
];
const line = parts.join("");
const MAX = 280;

if (!line.trim() || line.length > MAX || line.includes("\n")) {
  throw new Error(`entry line fails the gate: ${line.length} chars (max ${MAX})`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
