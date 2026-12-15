/** Small reinforcement calculator behind the sample beam. Cutting lengths follow the BS 8666 formulas for shapes 00, 21 and 51. */
export type BeamSpec = { length: number; width: number; depth: number; cover: number; main: number; count: number; top: number; topCount: number; link: number; spacing: number };
export const sampleBeam: BeamSpec = { length: 7200, width: 400, depth: 700, cover: 40, main: 25, count: 4, top: 20, topCount: 3, link: 10, spacing: 150 };

export type Row = { mark: string; what: string; size: number; count: number; shape: "00" | "21" | "51"; dims: string; length: number; kg: number };

const bendRadius = (d: number) => (d <= 16 ? 2 * d : 3.5 * d);
const hook: Record<number, number> = { 8: 115, 10: 120, 12: 125, 16: 130 };
const up25 = (n: number) => Math.ceil(n / 25) * 25;
/** kg per metre of bar */
export const weight = (d: number) => (d * d) / 162.2;

export const linkCount = (s: BeamSpec) => Math.floor((s.length - 100) / s.spacing) + 1;

export function schedule(s: BeamSpec): Row[] {
  const run = s.length - 2 * s.cover;
  const u = (d: number, leg: number) => up25(leg * 2 + run - bendRadius(d) - 2 * d);
  const a = s.depth - 2 * s.cover;
  const b = s.width - 2 * s.cover;
  const c = hook[s.link];
  const rows: Omit<Row, "kg">[] = [
    { mark: "01", what: "Bottom bars", size: s.main, count: s.count, shape: "21", dims: `300 / ${run} / 300`, length: u(s.main, 300) },
    { mark: "02", what: "Top bars", size: s.top, count: s.topCount, shape: "21", dims: `300 / ${run} / 300`, length: u(s.top, 300) },
    { mark: "03", what: "Links", size: s.link, count: linkCount(s), shape: "51", dims: `${a} / ${b}`, length: up25(2 * (a + b + c) - 2.5 * bendRadius(s.link) - 5 * s.link) },
    { mark: "04", what: "Side bars", size: 12, count: 4, shape: "00", dims: `${run}`, length: up25(run) },
  ];
  return rows.map((r) => ({ ...r, kg: (r.count * r.length * weight(r.size)) / 1000 }));
}
/** Clear distance between bottom bars, in millimetres */
export const clearGap = (s: BeamSpec) => (s.width - 2 * s.cover - 2 * s.link - s.count * s.main) / (s.count - 1);

/* Cutting plan ------------------------------------------------------- */
export const STOCK = 12000;
export const CUT_SIZE = 25;
export const demand = [
  { mark: "A", length: 7700, count: 3 },
  { mark: "B", length: 5450, count: 6 },
  { mark: "C", length: 3950, count: 9 },
  { mark: "D", length: 2850, count: 8 },
];
export type Piece = { id: string; mark: string; length: number; bar: number; at: number };

function cut(groups: { id: string; mark: string; length: number }[][]) {
  const left: number[] = [];
  const out: Piece[] = [];
  for (const g of groups) {
    const from = left.length;
    for (const p of g) {
      let i = left.findIndex((l, k) => k >= from && l >= p.length);
      if (i < 0) i = left.push(STOCK) - 1;
      out.push({ ...p, bar: i, at: STOCK - left[i] });
      left[i] -= p.length;
    }
  }
  const waste = left.reduce((a, b) => a + b, 0);
  return { pieces: out, left, bars: left.length, wasteKg: (waste / 1000) * weight(CUT_SIZE), wastePc: (waste / (left.length * STOCK)) * 100 };
}
const all = demand.map((d) => Array.from({ length: d.count }, (_, k) => ({ id: d.mark + k, mark: d.mark, length: d.length })));
export const plans = {
  /** Each mark cut from its own stock bars */
  apart: cut(all),
  /** All marks planned together, longest first */
  together: cut([all.flat().sort((a, b) => b.length - a.length)]),
};
