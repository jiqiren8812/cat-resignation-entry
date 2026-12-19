import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "I hereby resign: pspsps is not my title, and 6 a.m. is not my shift.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
