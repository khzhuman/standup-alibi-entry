import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry I missed standup — my alarm went off, I hit snooze, and my phone took that as a legally binding agreement to sleep for eight more hours.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entry = line.replace(/\n+$/, "");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
