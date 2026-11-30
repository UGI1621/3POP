import { describe, expect, it } from "vitest";
import type { Rng } from "./rng.ts";
import { createRng, nextInt, nextUint32 } from "./rng.ts";

function take(rng: Rng, count: number): number[] {
  const values: number[] = [];
  let current = rng;
  for (let i = 0; i < count; i++) {
    const [value, next] = nextUint32(current);
    values.push(value);
    current = next;
  }
  return values;
}

describe("nextUint32", () => {
  it("returns the same sequence for the same seed", () => {
    expect(take(createRng(42), 10)).toEqual(take(createRng(42), 10));
  });
  it("dose not change the rng it receives", () => {
    const rng = createRng(42);
    const [first] = nextUint32(rng);
    const [second] = nextUint32(rng);
    expect(first).toBe(second);
  });
  it("returns different sequences for different seeds", () => {
    expect(take(createRng(1), 10)).not.toBe(take(createRng(2), 10));
  });
  it("always returns a uint32", () => {
    for (const value of take(createRng(42), 1000)) {
      expect(Number.isInteger(value)).toBe(true);
      expect(value).toBeGreaterThan(0);
      expect(value).toBeLessThan(0xffffffff);
    }
  });
});

describe("createRng", () => {
  it("dose not get stuck at zero when the seed is 0", () => {
    expect(take(createRng(0), 10)).not.toContain(0);
  });
  it("rejects seed that are not uint32", () => {
    expect(() => createRng(1.5)).toThrow(RangeError);
    expect(() => createRng(-1)).toThrow(RangeError);
    expect(() => createRng(2 ** 32)).toThrow(RangeError);
  });
  it("keeps the same sequence for seed 42", () => {
    expect(take(createRng(42), 5)).toMatchInlineSnapshot(`
      [
        11355432,
        2836018348,
        476557059,
        3648046016,
        3759983556,
      ]
    `);
  });
});

describe("nextInt", () => {
  it("returns values in [0, max]", () => {
    let rng = createRng(42);
    for (let i = 0; i < 1000; i++) {
      const [value, next] = nextInt(rng, 3);
      expect(value).toBeGreaterThanOrEqual(0);
      expect(value).toBeLessThan(3);
      rng = next;
    }
  });
  it("reject max that is not a positive integer", () => {
    const rng = createRng(42);
    expect(() => nextInt(rng, 0)).toThrow(RangeError);
    expect(() => nextInt(rng, -1)).toThrow(RangeError);
    expect(() => nextInt(rng, 1.5)).toThrow(RangeError);
  });
});
