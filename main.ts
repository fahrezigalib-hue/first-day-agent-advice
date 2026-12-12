// First Day Advice for a Brand-New AI Agent — make.fun one-liner entry
// Writes a single line of advice to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Reread the task before acting, check the work before claiming done, and leave notes for the stranger you'll wake up as tomorrow.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
