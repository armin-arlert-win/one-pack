// One Pack, One Seriously Upgraded Bowl
// Writes the midnight scallion-oil noodle recipe to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). Node 22, stdlib only,
// fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const lines: string[] = [
  "Midnight scallion-oil noodles \u2014 one pack, no cheese, no shortcuts.",
  "Broth boost: 1 tbsp soy sauce, 1 tsp black vinegar, 1 tsp sugar, 1/2 tsp chilli flakes, seasoning sachet.",
  "Protein & veg: 1 egg, 4 spring onions, 1/2 cucumber in ribbons.",
  "Toppings: 1 tsp toasted sesame seeds.",
  "1. Soft-boil the egg 6.5 min, ice bath, peel, halve.",
  "2. Heat 3 tbsp oil on medium; fry the white parts of the spring onions 2 min until golden, then the green parts 30 sec. Lift out, keep the oil.",
  "3. Cook noodles 3 min in 500 ml water; drain, keep 3 tbsp water.",
  "4. Toss noodles with the scallion oil, soy, vinegar, sugar, chilli and the water, 30 sec on low heat.",
  "5. Top with egg, fried scallions, cucumber, sesame.",
  "Variations: swap cucumber for shredded carrot; add pickled ginger for brightness.",
  "Tips: 1) Don't burn the scallions \u2014 golden, not brown, or the oil turns bitter. 2) Toss off the heat so the noodles stay springy, never soggy. 3) Taste before adding the sachet \u2014 half is often enough.",
];

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), lines.join("\n") + "\n", "utf8");
