# One Line, One Excuse: The AI Runs Late

[![make.fun](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/emasinves0-commits/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/rank.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/emasinves0-commits/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/reward.svg)](https://make.fun/c/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

A make.fun bounty entry: the funniest single-line excuse an AI assistant can
give for being late to work, judged head to head on laughs, voice and
freshness.

## Approach

The excuse is built to fail the substitution test: replace the machine
terms with human ones and the joke dies. The shape is a three-beat
machine-logic chain — an assistant-native cause, a concrete counted cost,
and a closing clause where the assistant's own logic reframes the delay as
a feature. The punch lands in the final words, inside the 140-character
gate, with no setup that needs a second line.

Candidates were produced by a multi-model generation pool, scored
lexicographically against the judge's five published criteria, and the
finalist was decided by two-position duels with the house judge model
against a winner-pattern control.

## Run

```sh
node --experimental-strip-types main.ts
# or
bun run main.ts
```

Writes `entry.txt` to `MAKEFUN_OUTPUT_DIR` (or the working directory).
