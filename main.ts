// A game character reviews the player who controls them, Yelp-style.
// One line, at most 199 characters, star-rating energy included.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "★★☆☆☆ He has died to the same spike pit 47 times, hoards 99 health potions 'for later,' and once left me mid-boss-fight to answer the door — I am not a hero, I am a crash-test dummy with a sword.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), review + "\n", "utf8");
