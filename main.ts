import { mkdirSync, writeFileSync } from "node:fs";

// One complete upgraded recipe for a single pack of instant noodles.
// Fixed text: no randomness, no dates, no environment reads — every run
// writes byte-identical output to /output/entry.txt.
const RECIPE = `MISO-BUTTER CORN NOODLES — one pack upgraded
Broth: 500 ml water, the seasoning sachet, 1 tbsp white miso, 1 tsp soy sauce, 1 tsp sesame oil.
Protein: 1 egg, soft-boiled; 60 g frozen sweetcorn.
Veg: 2 spring onions, sliced; 1/2 lime.
Toppings: 1 tbsp chilli crisp, 1 tsp toasted sesame seeds.
1. Boil egg 6 min 30 sec, cool in cold water, peel, halve.
2. Boil 500 ml water, cook noodles 2 min on medium-high, drain, save 100 ml noodle water.
3. Melt 1 tsp butter, fry corn 2 min on high until charred at the edges.
4. Off heat, whisk miso, seasoning and soy into the hot noodle water, stir in sesame oil.
5. Bowl: noodles, broth, corn, egg, spring onions, chilli crisp, sesame, lime juice. Eat at once.
Variations: (a) swap corn for 80 g mushrooms + 1 garlic clove, fried; (b) swap lime for 1 tbsp rice vinegar + a pinch of sugar.
Tips: (1) cook noodles apart from the broth, or starch clouds it; (2) never boil miso — it loses aroma; (3) eat within 5 minutes, or the noodles go soggy.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
