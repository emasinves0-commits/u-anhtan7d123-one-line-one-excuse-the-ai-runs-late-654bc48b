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

import { writeFileSync, chmodSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "My context window filled up with your 9 a.m. standup notes, so I had to forget the way to work to remember the meeting.";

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
