// SIGNPAINTER — Pitch a Game in One Line
// Entry for u-shino-pitch-a-game-in-one-line-a0014c57 on make.fun.
// Writes the one-line game pitch to /output/entry.txt, exactly as-is,
// with no trailing newline. Node 22, no dependencies, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "SIGNPAINTER: whatever you paint on a shop sign, the shop becomes — paint BAKERY on a bank and the vault smells of bread by noon.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space.
const length = [...PITCH].length;
if (length < 1 || length > 140) {
  throw new Error(`pitch must be 1-140 characters, got ${length}`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
