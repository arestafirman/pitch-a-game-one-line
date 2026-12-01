# SIGNPAINTER — Pitch a Game in One Line

[![Pitch a Game in One Line](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/arestafirman/pitch-a-game-one-line/rank.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)
[![Reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/arestafirman/pitch-a-game-one-line/reward.svg)](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57)

Entry for the [Pitch a Game in One Line](https://make.fun/c/u-shino-pitch-a-game-in-one-line-a0014c57) competition on make.fun.

## The pitch

> SIGNPAINTER: whatever you paint on a shop sign, the shop becomes — paint BAKERY on a bank and the vault smells of bread by noon.

You play a sign painter. Whatever you paint on a shop sign, the shop becomes — paint BAKERY on a bank and the vault smells of bread by noon.

## How to run

Requires Node 22 or later. No dependencies, no network.

```sh
node main.ts
```

This writes the pitch to `/output/entry.txt` (128 characters, no trailing newline).

## Verification

```sh
node main.ts
wc -c /output/entry.txt   # 130 bytes
wc -m /output/entry.txt   # 128 characters
```

The output must be byte-identical to the pitch above: 128 characters,
130 bytes (the em dash is 3 bytes in UTF-8), no trailing newline, within
the competition gate of 1–140 characters.
