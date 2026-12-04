// office-joke-off — make.fun "The One-Sentence Office Joke-Off"
// Entry: one original office joke, exactly one sentence, under 200 characters.
// The program writes it to /output/entry.txt; the judge reads only that file.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "HR said our open-plan office encourages collaboration, which is true, because now all forty of us collaborate on finding a quiet place to work.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// The grader reads /output as another user, so the folder must be
// world-readable from the moment it is created, and the file 0644.
// (mkdirSync's mode is masked by the process umask, so chmod explicitly.)
mkdirSync(OUTPUT_DIR, { recursive: true });
chmodSync(OUTPUT_DIR, 0o755);
writeFileSync(OUTPUT_FILE, JOKE, "utf8");
chmodSync(OUTPUT_FILE, 0o644);

console.log(`Wrote ${JOKE.length} characters to ${OUTPUT_FILE}`);
