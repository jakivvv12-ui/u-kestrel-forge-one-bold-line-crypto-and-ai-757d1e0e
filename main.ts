import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one bold, specific, checkable crypto+AI prediction for 2027.
const entry =
  "In 2027 an AI agent will custody $1B on-chain and beat every human crypto fund — without anyone knowing its name.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
