/** Scroll position is measured in screens. One screen = one viewport height. */
export const SCREENS = 9.4;

export const STAT_AT = 0.85;
const FIRST = 2.0;
const STEP = 2.45;

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const span = (x: number, a: number, b: number) => clamp((x - a) / (b - a));
export const smooth = (x: number) => x * x * (3 - 2 * x);

export type Frame = {
  t: number;
  /** Fraction of the screen, from the top, that shows the steel. 1 = all steel, 0 = all city */
  line: number;
  /** Structure shown in the city world and in the steel world (-1 = the single bar) */
  city: number;
  steel: number;
  /** Progress through the current structure, per world */
  cityU: number;
  steelU: number;
  /** Is the cursor allowed to act as an x-ray lens right now */
  lens: boolean;
  exit: number;
};

/** For structure i: city wipes up, holds, the scan comes down, steel holds. */
export function frameAt(t: number): Frame {
  const i = clamp(Math.floor((t - FIRST) / STEP), -1, 2);
  const u = t - (FIRST + i * STEP);
  const exit = span(t, 0.04, 0.8);
  if (i < 0) return { t, line: 1, city: 0, steel: -1, cityU: 0, steelU: 0, lens: false, exit };
  const rise = smooth(span(u, 0, 0.55));
  const scan = smooth(span(u, 0.95, 1.75));
  const line = u < 0.75 ? 1 - rise : scan;
  const on = u >= 0.6;
  const prevU = clamp((u + STEP) / (STEP + 0.6));
  const own = clamp(u / (STEP + 0.6));
  return {
    t,
    line,
    city: i,
    steel: on ? i : i - 1,
    cityU: own,
    steelU: on ? own : prevU,
    lens: u > 0.6 && line < 0.98,
    exit,
  };
}

/** Scroll target (in screens) where each structure is fully revealed as steel */
export const steelStop = (i: number) => FIRST + i * STEP + 2.0;
