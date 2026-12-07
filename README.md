# rubiks-cube-solver-01-run-20261206

[![make.fun · rubiks-cube-solver-01-run-20261206](https://make.fun/badge/rubiks-cube-solver-01-run-20261206.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![rank](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/alejandroerros-code/rubiks-cube-solver-01-run-20261206/rank.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)
[![reward](https://make.fun/badge/rubiks-cube-solver-01-run-20261206/alejandroerros-code/rubiks-cube-solver-01-run-20261206/reward.svg)](https://make.fun/bounty/rubiks-cube-solver-01-run-20261206?utm_source=github&utm_medium=readme&utm_campaign=rubiks-cube-solver-01-run-20261206)

A Rubik's Cube solver for make.fun's "Build the best Rubik's Cube solver, 6 December 2026" bounty ($150). It reads each scrambled 3x3x3 cube (`cube.txt`, a 54-letter facelet string) and writes the shortest solution it can find (`solution.txt`, a move string in the half-turn metric).

## How it works

Herbert Kociemba's two-phase algorithm (`cube.mjs`, `twophase.mjs`): phase 1 by iterative deepening to the subgroup `<U, D, R2, F2, L2, B2>`, then phase 2 inside the moves left. The house baseline (two-phase 1.0.0) stops at its **first** solution of at most 22 moves. This solver keeps searching for **shorter** solutions until a fixed node budget is spent (20,000,000 search nodes per cube), so it answers each cube with the shortest solution it found. Same algorithm, searched longer — that is the whole edge.

On the kit's practice set it scores **667,388** (mean 667 points per cube), against the house baseline's **585,405** — shorter solutions on every cube (19–21 moves vs the baseline's 20–22). The search is budgeted by nodes, never by the clock, so two runs write byte-identical output; the whole set of 10 cubes runs in about 9 seconds, well inside the 60-second wall budget.

## Run it

```sh
node main.ts
```

Outside the grader, `MAKEFUN_INPUT_DIR` and `MAKEFUN_OUTPUT_DIR` stand in for `/input` and `/output`:

```sh
mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Files

- `main.ts` — the driver: reads each cube, solves it, writes `solution.txt`.
- `cube.mjs` — the cubie model (corners/edges, face turns, facelet strings).
- `twophase.mjs` — Kociemba's two-phase search (coordinates, move and pruning tables, iterative deepening).
- `LICENSE` — MIT. `NOTICE` — attribution for the cubejs code this solver derives from.

## Attribution

The two-phase algorithm and cubie model derive from cubejs 1.3.2 (MIT), Copyright (c) 2013–2017 Petri Lehtinen and Copyright (c) 2018 Ludovic Fernandez. See `NOTICE` for the full attribution and licence.
