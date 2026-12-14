// Sicilian Sunrise, Paris Dry-Down
// A short, safe DIY perfume recipe inspired by the publicly listed notes of
// Coco Mademoiselle (citrus -> rose/jasmine/lychee -> patchouli/vetiver/vanilla).
// Node standard library only. Writes the recipe to entry.txt in
// $MAKEFUN_OUTPUT_DIR, or /output when that variable is not set.

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Sicilian Sunrise, Paris Dry-Down — a Coco Mademoiselle-inspired DIY perfume
(10 ml spray; an inspired-by home blend, not the original formula or brand)

You need: a clean 10 ml glass spray bottle, a small glass beaker or vial,
droppers, and skin-safe fragrance/essential oils from a reputable supplier.

The blend (30 drops total, about 1.5 ml):
- Base: patchouli 4 drops, vetiver 1, vanilla 2, white musk 1
- Heart: rose 5 drops, jasmine 3, lychee fragrance oil 2
- Top: sweet orange 6 drops, bergamot FCF 4, grapefruit 2

Method:
1. Add the oils to the vial base-first, then heart, then top; swirl gently.
   Building upside-down anchors the patchouli dry-down before the bright
   citrus can flash off, so the rose stays luminous instead of soapy.
2. Top up with 8.5 ml perfumer's alcohol (about 15% concentrate). Only use
   this strength if every oil's supplier/IFRA leave-on limit allows it;
   otherwise scale down to the lowest limit (e.g. 20 drops + 9 ml alcohol
   for about 10%). Never exceed a supplier limit to chase strength.
3. Cap, label with the date and ingredients, and rest it 7-14 days in a
   cool, dark place, swirling once a day for the first week.
4. Test on a paper blotter first. Then patch-test a little on the inner
   elbow and wait 24 hours; stop using it if there is any irritation.

Safety: alcohol is flammable — keep away from flames, eyes, broken skin,
children, and pets. Use bergamot FCF (furanocoumarin-free) to reduce sun
sensitivity, and still avoid sunbathing on freshly sprayed skin. Personal
use only; do not sell or gift it as a branded product.

What you get: a sparkling orange opening, a clean rose-jasmine heart with a
hint of lychee, and a dry patchouli-vanilla trail — recognisably in the
Mademoiselle family, mixed in ten minutes from ten small bottles.
`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) {
  mkdirSync(outDir, { recursive: true });
}
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`Wrote ${entry.length} characters to ${join(outDir, "entry.txt")}`);
