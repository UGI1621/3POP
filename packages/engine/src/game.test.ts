import { describe, expect, it } from "vitest";
import { createGame } from "./game.ts";
import { createRng } from "./rng.ts";

describe("createGame", () => {
  it("start with the initial state from rules.md section 1", () => {
    expect(createGame(42)).toEqual({
      tick: 0,
      board: [[], [], []],
      rng: createRng(42),
      score: 0,
      phase: 1,
      nextAutoSpawnTick: 0,
      pendingGray: 0,
      gameOver: false,
    });
  });

  it("gives different rng states for different seeds", () => {
    expect(createGame(1).rng).not.toEqual(createGame(2).rng);
  });

  it("reject seeds that are not uint32", () => {
    expect(() => createGame(-1)).toThrow(RangeError);
  });
});
