// xorshift32 (Marsaglia, 2003)
// 상태를 값으로 받고 새 상태를 반환하는 순수 함수만 둔다. 숨은 전역 상태는 없다.
export type Rng = { readonly state: number };

const UINT32_MAX = 0xffffffff;
const ZERO_SEED_REPLACEMENT = 0x9e3779b9;

export function createRng(seed: number): Rng {
  if (!Number.isInteger(seed) || seed < 0 || seed > UINT32_MAX) {
    throw new RangeError(
      `seed must be an integer in [0, ${UINT32_MAX}]: ${seed}`,
    );
  }
  const state = seed === 0 ? ZERO_SEED_REPLACEMENT : seed;
  return { state };
}

export function nextUint32(rng: Rng): [number, Rng] {
  let x = rng.state;
  x ^= x << 13;
  x ^= x >>> 17;
  x ^= x << 5;
  x >>>= 0; // to uint32_t casting
  return [x, { state: x }];
}

export function nextInt(rng: Rng, max: number): [number, Rng] {
  if (!Number.isInteger(max) || max <= 0) {
    throw new RangeError(`max must be a positive integer: ${max}`);
  }
  const [value, next] = nextUint32(rng);
  return [value % max, next];
}
