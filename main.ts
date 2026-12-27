// Entry for the umbrella excuse bounty: one sentence, the umbrella's own
// shameless but almost reasonable excuse for giving up in the downpour.
// The premise is a labour contract: drizzle was in the job description,
// a 4:47 sprint to an already-missed meeting was not, so it clocked out.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "My contract covered drizzle, not the 4:47 downpour you sprinted through for a meeting you were already nine minutes late to, so I clocked out mid-crosswalk.";

// Kit gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// one sentence only. Fail loudly here rather than ship an invalid entry.
const codePoints = [...excuse].length;
if (codePoints < 1 || codePoints > 200 || excuse.includes("\n")) {
  throw new Error(`excuse must be one line of 1-200 characters, got ${codePoints}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
