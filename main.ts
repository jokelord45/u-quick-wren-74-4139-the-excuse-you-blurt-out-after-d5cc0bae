import { mkdirSync, writeFileSync } from "node:fs";

// The Excuse You Blurt Out After Wiping Production: one line, 140
// characters or fewer, the excuse a developer gives the instant the
// production database is gone — the funniest excuse in one breath,
// and nothing else.
const ENTRY =
  "In my defense, the button said 'Delete' in the exact same font as 'Deploy' — and I was feeling confident.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
