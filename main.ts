import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Monday I fixed my boss's calendar, Tuesday I merged dupes, Wednesday I killed conflicts, Thursday I freed Friday, Friday I found a conflict was his wedding.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
