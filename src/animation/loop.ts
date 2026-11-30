/**
 * The film is one seamless loop. Every animated quantity is a pure function of
 * `t` in [0, LOOP) whose periods divide LOOP, so frame N and frame N + LOOP*fps
 * are identical and any frame can be rendered independently.
 */
export const LOOP = 15;
export const TAU = Math.PI * 2;

/** Uniforms shared by every shader material (updated once per frame). */
export const globalUniforms = {
  uTime: { value: 0 },
  uLoop: { value: LOOP },
  /** Device pixels per world unit, for resolution-independent point sizes. */
  uPixelScale: { value: 100 },
};

export const fract = (x: number) => x - Math.floor(x);

/** Sine with an integer number of cycles per loop. */
export const osc = (t: number, cycles: number, phase = 0) => Math.sin(TAU * (t * cycles / LOOP + phase));

/** 0..1 sawtooth with an integer number of cycles per loop. */
export const saw = (t: number, cycles: number, offset = 0) => fract(t * cycles / LOOP + offset);

export const smoothstep = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

/**
 * A smooth "hold then move" envelope for discrete gestures (a bird turning its
 * head, for example). Returns 0 outside [start, end], rising to 1 over `ease` s.
 */
export const pulse = (t: number, start: number, end: number, ease = 0.35) =>
  smoothstep(start, start + ease, t) * (1 - smoothstep(end - ease, end, t));

/** Deterministic PRNG (mulberry32). */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let r = Math.imul(a ^ (a >>> 15), 1 | a);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
