import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a single line of terrible advice from a smart home device to its owner, 1 to 280 characters, no newline. The fridge speaks as itself, offering terrible advice with honest-help confidence: old leftovers are now roommates, so eating them would be eating colleagues.
const line = "The leftovers have been in here so long they have earned seniority, so I have promoted them to roommates; do not eat your colleagues.";

// Gate self-check: only UTF-8 text of 1 to 280 characters on one line,
// never blank, is judged. Fail loudly here rather than ship a line the
// gate would refuse.
if (line.length < 1 || line.length > 280 || line.includes("\n") || !line.trim()) {
  throw new Error(`line out of gate bounds: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
