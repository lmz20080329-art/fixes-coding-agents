import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One system-prompt line for AI coding agents: it closes the verification
// loop agents most often skip — declaring work done without running tests.
const SENTENCE =
  "Never declare a task done until you have run the project's tests and pasted their passing output; anything untested is unverified, not finished.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Gate guard: the bounty only judges UTF-8 text of 1-200 characters that is
// not only whitespace. Refuse to write an invalid entry rather than ship one.
if (SENTENCE.length < 1 || SENTENCE.length > 200 || !/\S/.test(SENTENCE)) {
  throw new Error(
    `Invalid entry: ${SENTENCE.length} characters, must be 1-200 non-whitespace characters.`,
  );
}
writeFileSync(join(outDir, "entry.txt"), SENTENCE, "utf8");
console.log(`Wrote ${SENTENCE.length} characters to ${join(outDir, "entry.txt")}`);
