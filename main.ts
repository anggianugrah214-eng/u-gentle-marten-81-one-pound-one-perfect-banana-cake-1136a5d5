// One Pound, One Perfect Banana Cake — a complete classic banana cake
// recipe built on one pound each of flour, butter, sugar, eggs and very
// ripe bananas, with every amount in pounds and grams, mixing and baking
// steps with times and temperatures, two variation ideas and three
// fail-proof tips (moist crumb, even rise, banana flavour that comes
// through). Written fresh in this session for make.fun's bounty of the
// same name.
//
// The recipe: a true pound-cake balance (1 lb of each of the five),
// creamed butter and sugar for lift, mashed black-spotted bananas folded
// in for flavour, a 23 cm round tin at 170°C, and the skewer test —
// moist crumbs, not wet batter — as the doneness sign a first-time baker
// can trust. Every line earns its place inside the 1000-character cap.
//
// Revision: trimmed the first draft from 1071 to 990 characters so the
// sealed gate (1–1000 characters) accepts it; the guard below fails
// loudly if a future edit ever breaks that cap again.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const entry = [
  "ONE-POUND BANANA CAKE",
  "1 lb (454 g) each: plain flour, butter, caster sugar, eggs (about 8), very ripe bananas (3, black-spotted). Heat oven to 170°C (325°F). Butter and line a 23 cm round tin.",
  "Mash bananas to a thick pulp. Cream butter and sugar 4 min until pale and fluffy. Beat in the eggs one at a time, then the bananas and 1 tsp vanilla. Fold in flour and 2 tsp baking powder, just until no streaks remain.",
  "Bake 55–65 min until deep golden; a skewer comes out with moist crumbs, not wet batter. Cool 15 min in the tin, then on a rack.",
  "The crumb is buttery and tender, the top caramelised, and every bite tastes of warm, honeyed banana.",
  "Variations: fold in 100 g dark chocolate chips; or swap vanilla for cinnamon and top with sliced banana.",
  "Tips: 1) Use bananas black and soft — under-ripe fruit gives no flavour. 2) Cream well, then never over-mix once the flour is in, or the cake turns tough and flat. 3) Check at 55 min: overbaking dries it; the skewer's moist crumbs are the sign.",
].join("\n");

// The sealed gate accepts UTF-8 text of 1 to 1000 characters, not only
// whitespace. Fail loudly here rather than write an entry that cannot win.
if (entry.length < 1 || entry.length > 1000 || entry.trim().length === 0) {
  throw new Error(`entry must be 1-1000 characters, got ${entry.length}`);
}

// Format gate: the entry must be valid UTF-8, not just any JS string.
// A lone surrogate would survive the length check above yet fail the
// gate's UTF-8 requirement, so round-trip it through a fatal decoder.
const entryBytes = new TextEncoder().encode(entry);
if (new TextDecoder("utf-8", { fatal: true }).decode(entryBytes) !== entry) {
  throw new Error("entry is not valid UTF-8 text");
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(`${OUTPUT_DIR}/entry.txt`, entry);

// Post-write verification: read the file back and refuse to finish
// unless it is byte-identical to the entry we just gated, so a partial
// write or an encoding surprise can never silently ship a broken entry.
const written = readFileSync(`${OUTPUT_DIR}/entry.txt`, "utf8");
if (written !== entry || Buffer.byteLength(written, "utf8") !== entryBytes.length) {
  throw new Error("entry.txt on disk does not match the gated entry");
}
