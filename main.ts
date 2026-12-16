// Writes this entry's text to entry.txt in the output directory.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text =
  "In my defence, I warmed the exact spot you like and kept one side of the pillow cool; out there the floor is cold and full of responsibilities, so five more minutes is a hostage negotiation I am winning.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
