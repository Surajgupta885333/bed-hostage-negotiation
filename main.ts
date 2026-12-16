// bed-hostage-negotiation — the bed's own excuse for keeping you.
//
// The bed argues like a lawyer: it did the work (warmed spot, cool
// pillow side), the outside world offers only cold floors and
// responsibilities, so staying put is framed as a negotiation the
// bed is already winning.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const text =
  "In my defence, I warmed the exact spot you like and kept one side of the pillow cool; out there the floor is cold and full of responsibilities, so five more minutes is a hostage negotiation I am winning.";

// The gate rejects anything over the cap or spread over several lines,
// so fail loudly here instead of shipping an invalid entry.
if (!text.trim() || text.length > MAX_CHARS || text.includes("\n")) {
  throw new Error(`entry must be one line of at most ${MAX_CHARS} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
console.log(text);
