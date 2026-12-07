// The worst sentence in a code review, berkahmuse entry.
// Angle: the smallest possible nit with the largest possible blast radius —
// a boolean that arrived as a string, in the one variable guarding admin.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const variable = "isAdmin";
const value = "'false'";
const consequence = "this PR has just promoted every user to admin";

const line =
  `One small nit: \`${variable}\` is the string ${value}, ` +
  `which is truthy, so ${consequence}.`;

// Gate: UTF-8 text of 1 to 280 characters, not only white space.
const chars = [...line].length;
if (chars < 1 || chars > 280 || line.trim() !== line || line.includes("\n")) {
  throw new Error(`gate: ${chars} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
process.stdout.write(`${line}\nchars=${chars}\n`);
