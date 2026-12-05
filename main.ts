// The Worst Excuse for Replying k to a Three-Paragraph Message
// Entry for the make.fun bounty u-ryns-the-worst-excuse-for-replying-k-to-a-three-a512a707.
// Writes one one-line excuse (at most 280 characters) to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I was halfway through a beautiful reply when my grandma called to ask why the Wi-Fi was blinking, and by the fourth time I explained the router, 'k' was all the love I had left.";

// The sealed gate only accepts UTF-8 text of 1 to 280 characters, not only
// whitespace, on a single line — refuse to write anything that breaks it.
if (EXCUSE.length === 0 || EXCUSE.length > 280) {
  throw new Error(`Excuse must be 1-280 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0 || EXCUSE.includes("\n")) {
  throw new Error("Excuse must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EXCUSE, "utf8");
console.log(`Wrote ${EXCUSE.length} characters to ${join(outDir, "entry.txt")}`);
