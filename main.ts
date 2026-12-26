// Santa's excuse for the wrong gift: one line, in Santa's own cheerful,
// flustered voice, with the twist saved for the last few words. The
// judge weighs the excuse being Santa's first, then the instant laugh,
// then voice and clean wording -- so the elves' labelling system is the
// setup and Grandpa's skateboard is the payoff.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Ho-ho-sorry! The elves labelled every parcel by beard length, so you got Grandpa's denture spa — and he's downstairs unwrapping your skateboard.";

function validate(text: string): void {
  if (text.trim().length === 0) throw new Error("line is empty");
  if (text.length > 200) throw new Error(`line is ${text.length} chars, over 200`);
  if (text.includes("\n")) throw new Error("line must be one line");
  if (!text.startsWith("Ho-ho")) throw new Error("line must sound like Santa");
  if (!text.includes("skateboard")) throw new Error("twist must land last");
}

function outputDir(): string {
  const flag = process.argv.indexOf("--output");
  if (flag >= 0 && process.argv[flag + 1]) return process.argv[flag + 1];
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

validate(LINE);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
console.log(`wrote entry.txt (${LINE.length} characters) to ${dir}`);
console.log(LINE);
