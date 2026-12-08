import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Drain the noodles 30 seconds early, then fry them in butter, the seasoning packet, chili crisp and a splash of their starchy water until glossy strands cling like restaurant ramen.";

if (entry.length > 180) throw new Error(`entry too long: ${entry.length} > 180`);
if ((entry.match(/[.!?]/g) ?? []).length !== 1) throw new Error("entry must be one sentence");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
console.log(entry);
