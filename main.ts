// The Robot Vacuum's Funniest Excuse
// make.fun bounty u-eager-stork-81-9647-the-robot-vacuum-s-funniest-9822fbd2
//
// This program writes a single line — the excuse a robot vacuum gives
// for missing a spot — to /output/entry.txt (or $OUTPUT_DIR/entry.txt
// when OUTPUT_DIR is set, for local testing). Pure Node standard
// library, no dependencies, no network access.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.OUTPUT_DIR ?? "/output";

// The vacuum's excuse, exactly one line of 105 characters.
const ENTRY =
  "I didn't miss that spot — I unionised with the dust bunnies and we're on strike until the cat apologises.";

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, "entry.txt"), ENTRY, "utf8");
