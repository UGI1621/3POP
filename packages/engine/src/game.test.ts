import { describe, expect, it } from "vitest";
import { createGame, step } from "./game.ts";
import { createRng } from "./rng.ts";
import type { GameState } from "./types.ts";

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

function run(state: GameState, ticks: number): GameState {
  let current = state;
  for (let i = 0; i < ticks; i++) {
    current = step(current);
  }
  return current;
}

describe("step", () => {
  it("spawns one color bar in each column at tick 0", () => {
    const state = step(createGame(42));
    expect(state.tick).toBe(1);
    expect(state.nextAutoSpawnTick).toBe(480);
    for (const column of state.board) {
      expect(column).toHaveLength(1);
    }
  });
  it("spawns again every 480 ticks", () => {
    const before = run(createGame(42), 480);
    const after = run(createGame(42), 481);
    for (const column of before.board) {
      expect(column).toHaveLength(1);
    }
    for (const column of after.board) {
      expect(column).toHaveLength(2);
    }
  });
  it("uses only colors 0 to 2 in phase 1", () => {
    const state = run(createGame(42), 480 * 10 + 1);
    for (const column of state.board) {
      for (const bar of column) {
        expect(bar.kind).toBe("color");
        if (bar.kind === "color") {
          expect(bar.color).toBeGreaterThanOrEqual(0);
          expect(bar.color).toBeLessThan(3);
        }
      }
    }
  });
});
