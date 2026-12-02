import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch: string =
  "Rumor: Steer a rumor mouth-to-mouth across town; each retelling mutates you, so reach the mayor to become law before turning to nonsense.";

const charCount: number = [...pitch].length;
if (charCount < 1 || charCount > 140) {
  console.error("pitch must be 1-140 characters");
  process.exit(1);
}
if (/[\r\n]/.test(pitch)) {
  console.error("pitch must be a single line");
  process.exit(1);
}
if (pitch !== pitch.trim()) {
  console.error("pitch must not have leading or trailing spaces");
  process.exit(1);
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch + "\n", "utf8");
console.log(pitch);
process.exit(0);
