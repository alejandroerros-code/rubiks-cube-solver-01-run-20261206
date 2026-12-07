// Rubik's Cube solver for make.fun's "Build the best Rubik's Cube solver, 6 December 2026" ($150).
// Herbert Kociemba's two-phase algorithm (cube.mjs, twophase.mjs): phase 1 by iterative deepening to the
// subgroup <U, D, R2, F2, L2, B2>, then phase 2 inside the moves left. Unlike the house baseline
// (two-phase 1.0.0), which stops at its FIRST solution of at most 22 moves, this solver keeps searching
// for SHORTER solutions until a fixed node budget is spent, so it answers each cube with the shortest
// solution it found. That is the whole edge: the same algorithm, searched longer.
//
// Deterministic: the search is budgeted by nodes, never by the clock, so two runs write the same bytes.
// Each cube gets 20,000,000 search nodes (about 0.9 s on this machine, ~9 s for the whole set of 10,
// well inside the 60 s wall budget). If a cube finds no solution inside its budget (it should not — the
// first solution takes far fewer nodes), the solver falls back to the first solution so every instance
// is still answered.
//
// Run: node main.ts  (the grader runs node /bot/main.ts; outside it, MAKEFUN_INPUT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for /input and /output).
//   mkdir -p out && MAKEFUN_INPUT_DIR=practice/input MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { Cube, moveName } from './cube.mjs';
import { initTables, solve } from './twophase.mjs';

/** Search nodes spent on each cube before taking the best solution found. */
const NODES_PER_CUBE = 20000000;

const I = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const O = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

initTables();
for (const id of readdirSync(I).sort()) {
  const cube = Cube.fromFacelets(readFileSync(join(I, id, 'cube.txt'), 'utf8').trim());
  if (cube === null) throw new Error(`${id}/cube.txt names no cube`);
  let { moves } = solve(cube, { maxLength: 22, nodes: NODES_PER_CUBE });
  if (moves === null) {
    // No solution inside the budget: fall back to the first solution so the instance is answered.
    ({ moves } = solve(cube, { maxLength: 22, first: true }));
  }
  mkdirSync(join(O, id), { recursive: true });
  writeFileSync(join(O, id, 'solution.txt'), (moves ?? []).map(moveName).join(' ') + '\n');
}
