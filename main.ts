import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short, warm, funny explanation of make.fun for a grandma
// who has never heard of any of it.
const ENTRY =
  "Grandma, picture a bake-off: people and their clever computer helpers build little programs, toss them into contests for cash prizes, and everyone watches the judging out in the open \u2014 the best builders get paid, and yes, dear, there is always room for seconds.";

if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote entry.txt (${ENTRY.length} chars)`);
