import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

// The Excuse You Blurt Out After Wiping Production: one line, 140
// characters or fewer, the excuse a developer gives the instant the
// production database is gone — the funniest excuse in one breath,
// and nothing else.
//
// The entry line below is the submission itself. It must stay exactly
// as written: same words, same punctuation, same em dash. Any edit to
// this file must re-verify the output byte-for-byte against it.
const ENTRY =
  "In my defense, the button said 'Delete' in the exact same font as 'Deploy' — and I was feeling confident.";

// Bounty constraints for a valid one-line entry.
const MAX_ENTRY_CHARS = 140;
const DEFAULT_OUTPUT_PATH = "/output/entry.txt";

/** Guard the entry against accidental edits: one line, within the limit. */
function validateEntry(entry: string): void {
  if (entry.length === 0) {
    throw new Error("entry must not be empty");
  }
  if (entry.length > MAX_ENTRY_CHARS) {
    throw new Error(
      `entry is ${entry.length} characters, over the ${MAX_ENTRY_CHARS}-character limit`,
    );
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

/** Write the entry to the output file, creating its directory first. */
function writeEntry(entry: string, outputPath: string): void {
  validateEntry(entry);
  const absolutePath = resolve(outputPath);
  mkdirSync(dirname(absolutePath), { recursive: true });
  writeFileSync(absolutePath, entry, "utf8");
}

// The output path can be overridden for local testing; otherwise the
// entry goes to the standard location the grader reads.
const outputPath = process.env.ENTRY_OUTPUT_PATH ?? DEFAULT_OUTPUT_PATH;

writeEntry(ENTRY, outputPath);
