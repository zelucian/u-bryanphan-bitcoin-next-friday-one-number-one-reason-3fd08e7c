// Bitcoin Next Friday: One Number, One Reason
//
// The call: $48,650 on Friday 18 Dec 2026.
// Tape behind it (13 Dec 2026): BTC near $47,600-$47,800 after bouncing
// from roughly $46,407-$46,492 lows, with Fear & Greed at 7. A failed
// breakdown at that level, into extreme fear, points to crowded shorts
// and a reclaim of the $48,000 resistance rather than a fresh leg down.
// The target sits modestly above $48,000 — roughly 2% over the
// $47,600-$47,800 tape: enough for a reclaim plus short covering to
// register, without assuming a euphoric run back to ~$50,432. One
// number, one positioning reason, nothing else to hide behind.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "$48,650 on Fri Dec 18 — Fear & Greed at 7 after the failed $46,492 breakdown means crowded shorts fuel a reclaim of $48,000.";

function assert(condition: boolean, message: string): void {
  if (!condition) {
    throw new Error(message);
  }
}

assert(LINE.length >= 1 && LINE.length <= 199, "line must be 1-199 characters");
assert(!LINE.includes("\n") && !LINE.includes("\r"), "line must be a single line");
assert(LINE === LINE.trim(), "line must not have leading or trailing space");
assert(/\$\d{1,3}(,\d{3})+/.test(LINE), "line must contain a $ number");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
