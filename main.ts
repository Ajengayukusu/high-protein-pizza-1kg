import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "One kilo of pizza. Over 120 grams of protein. Zero compromise. " +
  "Start with a crust of 200 g Greek yogurt and 200 g self-raising flour, rolled thin and crisp at the edges. " +
  "Spread 150 g rich tomato sauce, then 200 g low-fat mozzarella and 150 g shredded chicken breast, finished with spinach and chilli flakes. " +
  "Bake 15 minutes at 220 C in your home oven. " +
  "The yogurt crust and the chicken and cheese do the heavy lifting, so every slice tastes like proper pizza, cheesy, saucy, golden at the edges, and the protein stacks up past 120 g. " +
  "Bake it tonight and the whole kilo is dinner, not a diet.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });

for (const entry of readdirSync(outputDir)) {
  rmSync(join(outputDir, entry), { recursive: true, force: true });
}

writeFileSync(join(outputDir, "entry.txt"), ENTRY_TEXT, "utf8");
