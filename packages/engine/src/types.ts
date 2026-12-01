// 엔진의 상태와 조작 타입. 규칙의 기준은 docs/rules.md 이다.
// 모든 필드는 readonly. 상태를 바꿀 때는 새 객체를 만든다.

import type { Rng } from "./rng.ts";

export const COLUMN_COUNT = 3;
export const COLUMN_CAPACITY = 10;

// 색 번호. 0부터 시작한다. 실제로 어떤 색으로 그릴지는 client가 정한다.
export type ColorId = number;

// 막대는 일반(색 있음)이거나 회색이다.
export type Bar =
  | { readonly kind: "color"; readonly color: ColorId }
  | { readonly kind: "gray" };

// 열 한개. 0번이 맨 위(천장)다. 막대가 들어오면 아래로 쌓인다.
export type Column = readonly Bar[];

// 보드는 열 3개다. 열1 = 0번 열2 = 1번 열3 = 2번.
export type Board = readonly [Column, Column, Column];
export type ColumnIndex = 0 | 1 | 2; // 리터럴 유니온 3값중 하나만 가질 수 있다.

// 게임 한 판의 전체 상태. 이 값 하나만 있으면 게임을 이어서 진행할 수 있다.
export type GameState = {
  readonly tick: number; // 현재 tick. 0부터 시작한다.
  readonly board: Board;
  readonly rng: Rng; // 다음 난수를 뽑을 때 쓰는 상태
  readonly score: number;
  readonly phase: number; // 1부터 시작한다.
  readonly nextAutoSpawnTick: number; // 다음 자동 생성이 일어날 tick
  readonly pendingGray: number; // 회색 대기열에 쌓인 막대 수
  readonly gameOver: boolean;
};

export type Action =
  | {
      readonly type: "move";
      readonly from: ColumnIndex;
      readonly to: ColumnIndex;
    }
  | { readonly type: "spawn" };
