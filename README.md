# One Line: The Fridge at Midnight

[![make.fun · u-gemsen-one-line-the-fridge-at-midnight-e79e7f03](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![rank](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/aangerk/fridge-midnight-20261218/rank.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)
[![reward](https://make.fun/badge/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03/aangerk/fridge-midnight-20261218/reward.svg)](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03?utm_source=github&utm_medium=readme&utm_campaign=u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

One sentence, at most 280 characters: the funniest line about
opening the fridge at midnight. See the bounty:
https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03

## The entry (161 characters, 30 words)

> Midnight, barefoot, open fridge: I was eating shredded cheese by the handful when it started beeping — not because the door was open too long, but to tell on me.

## Why this line

- **The exact scene in five words:** "Midnight, barefoot, open
  fridge" is the whole brief before the joke even starts — cold
  feet, door hanging open, no setup wasted.
- **A specific, guilty detail:** shredded cheese eaten by the
  handful is the real midnight snack nobody plates, and it makes
  the narrator instantly complicit.
- **The beep is the twist:** everyone with a door-ajar alarm knows
  that beep; the line first gives its innocent cause ("the door
  was open too long"), then reassigns it a motive — the fridge
  isn't warning you, it's snitching on you.
- **Fresh angle:** no raccoon, no pickles, no judging leftovers, no
  cheese staring back, no tomorrow-self betrayal — the appliance
  as informant is a different culprit, and the punch lands on the
  last four words.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is 1–279 characters (161, or 162 with the
trailing newline, inside the 1–280 gate), is exactly one sentence,
and contains every required element.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 161 characters (162 with the trailing newline, 164 bytes
  UTF-8), inside the 1–280 character gate, and exactly one sentence.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
