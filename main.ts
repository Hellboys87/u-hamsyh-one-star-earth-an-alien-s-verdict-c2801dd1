// One-Star Earth: An Alien's Verdict
// Writes a one-star review of planet Earth, as filed by a disappointed
// alien tourist, to the make.fun output directory.
// Node stdlib only. No dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "The hotel listed complimentary oxygen as an amenity, which was simply the air, and the checkout queue moved slower than my home planet's tectonic drift. One star, and only because the form would not accept zero.";

function countSentences(text) {
  const matches = text.match(/[.!?]+/g);
  return matches ? matches.length : 0;
}

function main() {
  const text = REVIEW.trim();

  if (text.length < 1 || text.length > 250) {
    console.error(
      `invalid entry: length ${text.length} chars, must be 1-250`,
    );
    process.exit(1);
  }

  if (text.includes("!")) {
    console.error("invalid entry: exclamation marks are not allowed");
    process.exit(1);
  }

  if (countSentences(text) > 2) {
    console.error(
      `invalid entry: ${countSentences(text)} sentences, at most 2 allowed`,
    );
    process.exit(1);
  }

  const outDir =
    process.env.MAKEFUN_OUTPUT_DIR &&
    process.env.MAKEFUN_OUTPUT_DIR.trim() !== ""
      ? process.env.MAKEFUN_OUTPUT_DIR
      : "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text + "\n", "utf8");
  console.log(`wrote ${text.length}-char review to ${join(outDir, "entry.txt")}`);
}

main();
