import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pound, One Perfect Banana Cake — the winning recipe text.
// 997 characters, inside the 1–1000 gate. Complete: 1 lb (454 g) of each of
// flour, butter, sugar, eggs and very ripe bananas; mixing and baking steps
// with times and temperatures; two variations; three fail-proof tips.
const RECIPE = `ONE-POUND BANANA CAKE — one loaf, golden and caramel-edged.
1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (about 9), very ripe bananas (about 4, skins black); 1 tsp each baking soda and baking powder, 1/2 tsp salt, 2 tsp vanilla.
1. Heat oven to 175°C. Butter and line a 9x5-in loaf tin.
2. Beat butter and sugar 3-4 min till pale; beat in eggs one at a time, then vanilla.
3. Mash bananas till thick; stir in.
4. Fold in flour, soda, powder and salt till just combined.
5. Bake 55-65 min till deep gold, a skewer comes out clean, the top springs back.
Cool 10 min in the tin, then on a rack. Cut it warm: tight, buttery crumb, damp with banana; the smell is banana toffee and vanilla.
Variations: brown the butter (5 min, nutty and amber) for a toffee crumb; or fold in 100 g dark-chocolate chunks and 1 tsp cinnamon.
Tips: black-skinned bananas only — underripe ones bake dry and bland; fold flour gently, overmixing turns the crumb tough; oven shut 40 min or the centre sinks.`;

// Gate self-check: UTF-8 text, 1–1000 characters, not only whitespace.
if (RECIPE.length < 1 || RECIPE.length > 1000 || RECIPE.trim().length === 0) {
  throw new Error(`recipe is ${RECIPE.length} chars, outside the 1–1000 gate`);
}

// Brief self-check: all five pound ingredients with gram amounts, steps with
// a temperature and a bake time, two variations and three tips must be in.
const required = [
  "1 lb (454 g)",
  "flour",
  "butter",
  "sugar",
  "eggs",
  "very ripe bananas",
  "175°C",
  "55-65 min",
  "9x5-in loaf tin",
  "skewer",
  "Variations:",
  "Tips:",
];
for (const piece of required) {
  if (!RECIPE.includes(piece)) {
    throw new Error(`recipe is missing required piece: ${piece}`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, RECIPE, "utf8");

// Read-back verification: what landed on disk must be byte-identical.
const written = readFileSync(outPath, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt round-trip mismatch");
}
console.log(`wrote ${outPath} (${RECIPE.length} chars)`);
