// One Line, One Excuse: The AI Runs Late
// make.fun bounty u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b
//
// Strategy: the excuse must fail the substitution test — swap the machine
// terms for human ones and the joke should die. The winning shape for this
// family is a three-beat machine-logic chain: an assistant-native cause
// (context window, token budget, queue), a concrete counted cost, and a
// final clause where the assistant's own logic turns the delay into a
// feature it is proud of. The punch must land in the last few words.
//
// The entry below is selected by funnel: generate-all-models pool ->
// lexicographic scoring against the judge's five criteria -> GLM duels
// (two positions) against a winner-pattern control.

// Revision (round 1 live: fivewords placed 1833/2254, score 406476 —
// the internal gate win did not survive the live Swiss field; the
// politeness mechanism acts on the assistant's own speech, not on the
// job). The revision funnel (pool + seeds, lexicographic scoring,
// GLM two-position duels vs the live incumbent and a winner-pattern
// control) selected an identity-confusion line instead: the assistant
// clocked in the whole team, the attendance system accepted all 47,
// and the one arrival it no longer needed was the assistant's own.
// Mechanism acts on the workplace, counted cost up front, and the
// final clause reverses — helpfulness deletes the helper.

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I clocked in all 47 of us at 8:59, so the system marked everyone present and deleted me as a duplicate.";

function outputDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  if (dir && dir.length > 0) return dir;
  return process.cwd();
}

function main(): void {
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const file = join(dir, "entry.txt");
  writeFileSync(file, ENTRY + "\n", "utf8");
  chmodSync(file, 0o644);
}

main();
