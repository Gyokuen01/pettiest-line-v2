// The Pettiest Line a Program Ever Delivered — make.fun entry (revised v2)
//
// The program writes exactly one line of text to /output/entry.txt:
// the pettiest thing a piece of software has ever done to a person.
// The line is a fixed string: no randomness, no network, no clock,
// no environment input. Every run produces byte-identical output.
//
// Gate (from the competition rules): /output/entry.txt must be UTF-8
// text of 1 to 140 characters, not only white space. This line is
// 83 characters, one line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: a clipboard manager that hoards a password for weeks,
// then betrays its owner at the worst possible moment — in public.
const LINE: string =
  "My clipboard saved my password for three weeks, then pasted it into the group chat.";

function main(): void {
  const size: number = LINE.length;
  const blankOnly: boolean = LINE.trim().length === 0;
  const spansLines: boolean = LINE.includes("\n");
  if (size < 1 || size > 140 || blankOnly || spansLines) {
    throw new Error("entry line rejected: outside the one-line gate");
  }
  const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
  console.log(LINE);
}

main();
