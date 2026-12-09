// dog-yelp-review — make.fun entry for
// "A Dog's One-Line Yelp Review".
// The program writes exactly one line — a Yelp review by a dog —
// to /output/entry.txt.
// ATM (5 entries, titles): two generic titles, one food angle
// ("Four stars: the baby's high chair. Open three meals a day..."),
// one "Finish the Job". Brief's own examples (vet, vacuum, mailman,
// bath, dropped cheese) are the saturated lanes, so this entry takes
// an unsaturated one: the car window.
// Gemini Flash-Lite ranked 6 candidates; car window #1: strongest
// Yelp cadence, peak dog logic (high-speed smells), last line lands.
// Edit 2 (final, 168 chars): "a whole world of smells" makes the
// dog logic concrete — the joy is the smells, not the speed alone.
// "Five stars: the car window. Wind in my ears, a whole world of smells at 60 mph, would stick my head out again. The driver just holds the wheel and takes all the credit."
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  "Five stars: the car window. Wind in my ears, a whole world of smells at 60 mph, would stick my head out again. The driver just holds the wheel and takes all the credit.";

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry line must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
chmodSync("/output/entry.txt", 0o644);
