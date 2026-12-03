import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Slogan for make.fun — make.fun bounty
// u-steady-meteor-40-9218-one-line-slogan-for-make-fun-66a1fc5a
// One line, at most 140 characters: the catchiest slogan for make.fun.
const line =
  "One line in, a whole world out — make.fun turns your wildest idea into something you can play, share, and win.";

if (line.length > 140) throw new Error(`entry is ${line.length} chars, limit is 140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
