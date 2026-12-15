import { linkCount, type BeamSpec, type Row } from "@/lib/bbs";

const W = 1000;
/** Side view of the beam. Horizontal and vertical scales differ, as on many long-beam details. */
export function Elevation({ s, on, hover }: { s: BeamSpec; on?: string | null; hover?: (m: string | null) => void }) {
  const kx = (W - 80) / s.length;
  const ky = 170 / 700;
  const h = s.depth * ky;
  const x = (mm: number) => 40 + mm * kx;
  const y0 = 50;
  const c = s.cover * ky + 3;
  const n = linkCount(s);
  const bar = (m: string) => ({ className: `bar${on === m ? " on" : on ? " off" : ""}`, "data-mark": m, onPointerEnter: () => hover?.(m), onPointerLeave: () => hover?.(null) });
  const links = Array.from({ length: n }, (_, i) => x(50 + (i * (s.length - 100)) / (n - 1)));
  const top = y0 + c;
  const bot = y0 + h - c;
  const L = x(s.cover);
  const R = x(s.length - s.cover);
  const tag = (m: string, tx: number, ty: number, px: number, py: number) => (
    <g className={`tag${on === m ? " on" : ""}`}>
      <path d={`M${tx} ${ty < py ? ty + 13 : ty - 13}L${px} ${py}`} />
      <circle cx={tx} cy={ty} r="13" />
      <text x={tx} y={ty + 4.6}>{m}</text>
    </g>
  );
  return (
    <svg className="beam" viewBox={`0 0 ${W} ${y0 + h + 92}`} role="img" aria-label={`Side view of a sample beam, ${s.length} mm long and ${s.depth} mm deep, with numbered bars`}>
      <path className="conc" d={`M${x(0) - 14} ${y0 - 26}H${x(0) + 34}V${y0}H${x(s.length) - 34}V${y0 - 26}H${x(s.length) + 14}V${y0 + h + 26}H${x(s.length) - 34}V${y0 + h}H${x(0) + 34}V${y0 + h + 26}H${x(0) - 14}Z`} />
      <g {...bar("03")} strokeWidth={s.link / 6}>
        {links.map((l, i) => <path key={i} d={`M${l} ${top}V${bot}`} />)}
        <path className="hit" d={`M${L} ${(top + bot) / 2 - 22}H${R}`} />
      </g>
      <g {...bar("04")} strokeWidth="2">
        <path d={`M${L} ${top + (bot - top) * 0.36}H${R}M${L} ${top + (bot - top) * 0.64}H${R}`} />
      </g>
      <g {...bar("02")} strokeWidth={s.top / 5}>
        <path d={`M${L} ${top + 60}V${top}H${R}V${top + 60}`} />
      </g>
      <g {...bar("01")} strokeWidth={s.main / 5}>
        <path d={`M${L} ${bot - 60}V${bot}H${R}V${bot - 60}`} />
      </g>
      {tag("02", 330, 16, 350, top)}
      {tag("04", 650, 16, 668, top + (bot - top) * 0.36)}
      {tag("01", 330, y0 + h + 40, 350, bot)}
      {tag("03", 680, y0 + h + 40, links[Math.floor(n * 0.7)], bot)}
      <g className="dim">
        <path d={`M${x(0)} ${y0 + h + 74}H${x(s.length)}M${x(0)} ${y0 + h + 67}v14M${x(s.length)} ${y0 + h + 67}v14`} />
        <text x={W / 2} y={y0 + h + 68}>{s.length.toLocaleString("en-GB")}</text>
      </g>
    </svg>
  );
}

export function Section({ s, on }: { s: BeamSpec; on?: string | null }) {
  const k = 200 / 700;
  const w = s.width * k;
  const h = s.depth * k;
  const x0 = 110 - w / 2;
  const y0 = 12;
  const c = s.cover * k;
  const cls = (m: string) => `bar${on === m ? " on" : on ? " off" : ""}`;
  const row = (n: number, d: number, y: number) =>
    Array.from({ length: n }, (_, i) => {
      const a = x0 + c + (s.link + d / 2) * k;
      const b = x0 + w - c - (s.link + d / 2) * k;
      return <circle key={i} cx={a + ((b - a) * i) / (n - 1)} cy={y} r={(d / 2) * k} />;
    });
  return (
    <svg className="beam section" viewBox="0 0 220 252" role="img" aria-label={`Cross-section, ${s.width} by ${s.depth} mm`}>
      <rect className="conc" x={x0} y={y0} width={w} height={h} />
      <g className={cls("03")} strokeWidth={Math.max(1.6, s.link * k)}>
        <rect x={x0 + c} y={y0 + c} width={w - 2 * c} height={h - 2 * c} rx="5" fill="none" />
      </g>
      <g className={`${cls("02")} dot`}>{row(s.topCount, s.top, y0 + c + (s.link + s.top / 2) * k)}</g>
      <g className={`${cls("04")} dot`}>
        {[0.36, 0.64].map((f) => row(2, 12, y0 + c + (h - 2 * c) * f))}
      </g>
      <g className={`${cls("01")} dot bar-bottom`}>{row(s.count, s.main, y0 + h - c - (s.link + s.main / 2) * k)}</g>
      <g className="dim"><text x="110" y={y0 + h + 22}>{s.width} × {s.depth}</text></g>
    </svg>
  );
}

const GLYPH = { "00": "M4 12H76", "21": "M6 5V19H74V5", "51": "M24 4H56V20H24V4L33 11" };
export function Schedule({ rows, on, hover, caption }: { rows: Row[]; on?: string | null; hover?: (m: string | null) => void; caption: string }) {
  const total = rows.reduce((a, r) => a + r.kg, 0);
  return (
    <div className="bbs-wrap">
      <table className="bbs">
        <caption>{caption}</caption>
        <thead>
          <tr><th scope="col">Mark</th><th scope="col">Shape</th><th scope="col">Size</th><th scope="col">Count</th><th scope="col">Cut length</th><th scope="col">Weight</th></tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.mark} data-mark={r.mark} className={on === r.mark ? "on" : undefined} onPointerEnter={() => hover?.(r.mark)} onPointerLeave={() => hover?.(null)}>
              <th scope="row">{r.mark}<span>{r.what}</span></th>
              <td><svg viewBox="0 0 80 24" className="glyph" role="img" aria-label={`Shape ${r.shape}`}><path d={GLYPH[r.shape]} /></svg></td>
              <td>T{r.size}</td>
              <td>{r.count}</td>
              <td>{r.length.toLocaleString("en-GB")}</td>
              <td>{r.kg.toFixed(1)} kg</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><th scope="row" colSpan={5}>Total</th><td data-total={total.toFixed(1)}>{total.toFixed(1)} kg</td></tr>
        </tfoot>
      </table>
    </div>
  );
}
