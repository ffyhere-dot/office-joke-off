// office-joke-off — make.fun "The One-Sentence Office Joke-Off"
// Entry: one original office joke, exactly one sentence, under 200 characters.
// The program writes it to /output/entry.txt; the judge reads only that file.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "HR said our open-plan office encourages collaboration, which is true, because now all forty of us collaborate on finding a quiet place to work.";

const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

// /output is provided by the grader (0777, owned by root); the program
// must never chmod it — on the grader's read-only filesystem chmodSync
// on the directory throws EPERM and exits non-zero. Only chmod the
// entry file we create ourselves (0644, so the grader can read it).
// (mkdirSync's mode is masked by the process umask, so chmod the file
// explicitly after writing.)
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(OUTPUT_FILE, JOKE, "utf8");
chmodSync(OUTPUT_FILE, 0o644);

console.log(`Wrote ${JOKE.length} characters to ${OUTPUT_FILE}`);
