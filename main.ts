// The funniest excuse a microwave gives when it has stopped heating
// food but keeps spinning. Writes one first-person line to entry.txt
// in the output directory: $MAKEFUN_OUTPUT_DIR when set, otherwise
// /output (the grader's path).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I spun your dinner for two full minutes, lights on, beep and all — the heat quit this morning and left me doing all the spinning with none of the cooking.";

// Fail loudly instead of silently writing an entry the gate would refuse.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry is ${LINE.length} characters, outside the 1-280 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
console.log(`wrote ${LINE.length} characters to ${outPath}`);
