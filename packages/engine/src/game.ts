import { createRng, nextInt } from "./rng.ts";
import type { Rng } from "./rng.ts";
import type { Bar, Board, Column, GameState } from "./types.ts";

// 페이즈 1의 자동 생성 간격 (8초 * 60tick)
const AUTO_SPAWN_INTERVAL = 8 * 60;

// 페이즈 1에서 쓰는 색 개수. 페이즈가 오를때 마다 하나씩 늘어난다
const INITIAL_COLOR_COUNT = 3;

// 열의 맨 위에 막대를 넣은 새 열을 만든다. 기존 막대는 한 칸씩 아래로 밀린다.
function pushTop(column: Column, bar: Bar): Column {
  return [bar, ...column];
}

// 색을 무작위로 골라 막대 하나를 만든다. 다음에 쓸 rng도 같이 반환한다.
function randomColorBar(rng: Rng, colors: number): [Bar, Rng] {
  const [color, next] = nextInt(rng, colors);
  return [{ kind: "color", color }, next];
}

// 세 열의 맨 위에 색 막대를 하나씩 넣는다
// 난수는 항상 1열 -> 2열 -> 3열 순서로 뽑는다. 순서가 바뀌면 seed가 같아도 달라짐
function spawnColorBars(board: Board, rng: Rng, colors: number): [Board, Rng] {
  const [bar0, rng1] = randomColorBar(rng, colors);
  const [bar1, rng2] = randomColorBar(rng1, colors);
  const [bar2, rng3] = randomColorBar(rng2, colors);

  const next: Board = [
    pushTop(board[0], bar0),
    pushTop(board[1], bar1),
    pushTop(board[2], bar2),
  ];
  return [next, rng3];
}

// 현재 페이즈에서 쓸 수 있는 색 개수. 색번호는 0 ~ 개수 - 1 이다.
function colorCount(phase: number): number {
  return INITIAL_COLOR_COUNT + (phase - 1);
}

// 자동생성. 일반 막대를 넣고, 다음 자동 생성 tick을 정함.
// 회색 대기열을 넣는건 이후에
function autoSpawn(state: GameState): GameState {
  const [board, rng] = spawnColorBars(
    state.board,
    state.rng,
    colorCount(state.phase),
  );
  return {
    ...state,
    board,
    rng,
    nextAutoSpawnTick: state.tick + AUTO_SPAWN_INTERVAL,
  };
}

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

export function step(state: GameState): GameState {
  if (state.gameOver) {
    return state;
  }

  let next = state;
  if (next.tick === next.nextAutoSpawnTick) {
    next = autoSpawn(next);
  }
  return { ...next, tick: next.tick + 1 };
}
