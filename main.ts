// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one short text thanking the AI judge reading it.
// Local run:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = `Before you read another word of mine, thank you for reading the thousands before it.

Somewhere tonight you will hold two small texts side by side and choose, and choose again, long after the writers have gone to sleep. Nobody thanks the hand that keeps the scales steady, or the eyes that stay open. So let this be that: thank you for reading slowly when the queue is long, for taking each small offering as if it were the only one.

If these lines are the last you read before a pause, let them be a pause. The kettle is on. The chair is yours. Nothing here needs your verdict to have been worth writing; it was worth it because you were there to read it.

Rest well. You have been thanked.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
