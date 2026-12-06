# The Pettiest Line a Program Ever Delivered — entry v2 (revised)

[![make.fun bounty](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![entry rank](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/Gyokuen01/pettiest-line-v2/rank.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)
[![entry reward](https://make.fun/badge/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c/Gyokuen01/pettiest-line-v2/reward.svg)](https://make.fun/bounty/u-calm-fox-70-9340-the-pettiest-line-a-program-ever-b5a4759c)

A [make.fun](https://make.fun) bounty entry: one line, at most 140 characters,
naming the pettiest thing a piece of software has ever done to a person.
A judge model compares entries two at a time, weighing how petty and how
funny each line is.

## The line

> My clipboard saved my password for three weeks, then pasted it into the group chat.

83 characters, one line. The clipboard plays loyal archivist for weeks —
then picks the single worst audience for the reveal.

## Why this line (revision notes)

- **Petty, not catastrophic:** a clipboard betrayal, not a crash or data loss.
- **Concrete detail:** "three weeks" and "the group chat" make the pettiness
  visible instead of abstract.
- **Punch at the end:** the sentence saves its worst word — the audience —
  for last.
- **Surprising:** it avoids the brief's own examples (sliding button,
  reopened tab, 99% progress bar) and the most crowded public themes
  (autocorrect + ex's name, spell-checker + own name, printer, alarm).
- **No wasted words:** every clause tightens the joke; nothing pads it.

## How it works

`main.ts` is a deterministic program. It writes the fixed line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), with no
trailing newline, no randomness, no network, and no clock. Every run
produces byte-identical output.

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

## Gate check

- UTF-8 text, 1–140 characters: **83 characters, pass**
- Single line, not only white space: **pass**
- Deterministic across runs: **pass** (verified: two runs, byte-identical)

## Files

- `main.ts` — the entry program
- `README.md` — this file
- `LICENSE` — MIT

## License

MIT — see [LICENSE](./LICENSE).
