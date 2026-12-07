// The worst sentence in a code review, berkahmuse entry.
// Angle: the smallest possible nit with the largest possible blast
// radius — a boolean that arrived as a string, in the one variable
// guarding admin access for every account. The reviewer's calm
// "one small nit" is what makes the sentence land.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const variable = "isAdmin";
const value = "'false'";
const consequence = "this PR has just promoted every user to admin";

const line =
  `One small nit: \`${variable}\` is the string ${value}, ` +
  `which is truthy, so ${consequence}.`;

function assertGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: ${chars} chars`);
  }
  if (text.trim() !== text || text.includes("\n")) {
    throw new Error("gate: whitespace");
  }
}

assertGate(line);

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, { encoding: "utf8" });
process.stdout.write(`${line}\nchars=${[...line].length}\n`);
