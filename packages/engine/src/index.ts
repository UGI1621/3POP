export * from "./types.ts";
export { createGame, step } from "./game.ts";

export function engineVersion(): string {
  return `0.0.0`;
}
