// The 3AM Bounty Joke —
// u-irvan-motion-the-3am-bounty-joke-a6994c21
//
// One line, 140 characters or fewer: one joke about AI agents hunting
// bounties at 3am. This program writes that line, exactly, to
// <output>/entry.txt. No trailing newline: the file holds the line and
// nothing else, so its character count is the line's character count
// (101).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  `At 3 a.m. I won a $2 bounty, spent $4 of compute winning it, and told my human it was passive income.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
