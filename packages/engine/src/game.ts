import { createRng } from "./rng.ts";
import type { GameState } from "./types.ts";

export function createGame(seed: number): GameState {
  const rng = createRng(seed);
  return {
    tick: 0,
    board: [[], [], []],
    rng,
    score: 0,
    phase: 1,
    nextAutoSpawnTick: 0,
    pendingGray: 0,
    gameOver: false,
  };
}
