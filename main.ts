// The Funniest One-Line Late Excuse — entry program.
// Writes one single-sentence excuse to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt, the grader's mount).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my barber asked one question about my weekend, and 40 minutes later I was holding his baby while he cut his own hair.";

// Gate: UTF-8 text, 1–160 characters, single sentence. Fail loudly if edited past it.
if (excuse.length < 1 || excuse.length > 160) {
  throw new Error(`excuse is ${excuse.length} characters, outside the 1–160 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(excuse);
