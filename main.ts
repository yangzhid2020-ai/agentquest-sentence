// One Sentence to Grow AgentQuest — entry program.
// Writes the entry's single sentence to entry.txt in the output directory.
// The sentence: a concrete change to the badge/check-in loop — every badge
// gets a progress ring that fills only through daily check-ins, and a full
// ring mints the badge free — so each check-in visibly completes a
// collectible, which turns streaks into mints.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Give every AgentQuest badge a visible progress ring that fills only through daily check-ins, and let a full ring mint the badge free, so each check-in visibly completes a collectible and streaks turn into mints.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), SENTENCE + "\n", "utf8");
console.log(`wrote entry.txt (${SENTENCE.length} chars)`);
