// One-Sentence Moon Restaurant Review
// Writes a single-sentence restaurant review of the Moon to /output/entry.txt.
// The sentence is a fixed, hand-designed line: a dry critic's verdict (B+)
// praising the food and service, then turning on the one fresh complaint —
// an oxygen surcharge that only shows up after the diner has already cycled
// the airlock — and closing with a practical recommendation before the
// 384,400 km booking. One sentence, 207 characters, well under the 240 cap.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "B+: the basalt tartare is precise and the helmet-radio service is calm, but the oxygen surcharge only appears once you've cycled the airlock, so request the printed tariff before booking the 384,400 km trip.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} characters to /output/entry.txt`);
