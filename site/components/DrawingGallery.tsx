"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { drawings, elements, type ElementId } from "@/lib/drawings";

const used = (Object.keys(elements) as ElementId[]).filter((k) => drawings.some((s) => s.element === k));
const alt = (s: (typeof drawings)[number]) => `Rebar shop drawing: ${s.title}, ${s.project}`;

export default function DrawingGallery() {
  const [kind, setKind] = useState<ElementId | "all">("all");
  const shown = drawings.filter((s) => kind === "all" || s.element === kind);
  const [at, setAt] = useState<number | null>(null);
  const [zoom, setZoom] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  // Where to centre the drawing after zooming in, as a fraction of its width and height
  const focus = useRef<[number, number]>([0.5, 0.5]);
  const drag = useRef<{ x: number; y: number; l: number; t: number; moved: boolean } | null>(null);
  const cur = at === null ? null : shown[at];

  const open = (i: number, e: React.MouseEvent<HTMLElement>) => {
    opener.current = e.currentTarget;
    setZoom(false);
    setAt(i);
  };
  const go = (d: number) => {
    setZoom(false);
    setAt((a) => (a === null ? a : (a + d + shown.length) % shown.length));
  };

  useEffect(() => {
    const d = dialog.current!;
    if (at === null) {
      if (d.open) d.close();
      return;
    }
    if (!d.open) {
      d.showModal();
      d.querySelector<HTMLButtonElement>(".sd-close")?.focus();
      window.__lenis?.stop();
    }
  }, [at]);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el || !zoom) return;
    const [fx, fy] = focus.current;
    el.scrollLeft = fx * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = fy * el.scrollHeight - el.clientHeight / 2;
  }, [zoom, at]);

  const zoomIn = (cx: number, cy: number) => {
    const el = stage.current!;
    const [w, h] = cur!.size;
    const b = el.getBoundingClientRect();
    // The drawing is letterboxed inside the stage when it fits
    const k = Math.min(b.width / w, b.height / h);
    const ox = (b.width - w * k) / 2;
    const oy = (b.height - h * k) / 2;
    focus.current = [Math.min(1, Math.max(0, (cx - b.left - ox) / (w * k))), Math.min(1, Math.max(0, (cy - b.top - oy) / (h * k)))];
    setZoom(true);
  };

  const toggleZoom = () => {
    focus.current = [0.5, 0.5];
    setZoom((z) => !z);
  };

  const down = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    const el = stage.current!;
    drag.current = { x: e.clientX, y: e.clientY, l: el.scrollLeft, t: el.scrollTop, moved: false };
  };
  const move = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g || !zoom) return;
    const dx = e.clientX - g.x;
    const dy = e.clientY - g.y;
    if (Math.abs(dx) + Math.abs(dy) > 4) g.moved = true;
    stage.current!.scrollLeft = g.l - dx;
    stage.current!.scrollTop = g.t - dy;
  };
  const up = (e: React.PointerEvent) => {
    const g = drag.current;
    drag.current = null;
    if (g?.moved) return;
    if (zoom) setZoom(false);
    else zoomIn(e.clientX, e.clientY);
  };

  const key = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <>
      <fieldset className="chips p-tools">
        <legend className="sr">Element</legend>
        {(["all", ...used] as const).map((k) => (
          <label key={k}>
            <input type="radio" name="element" checked={kind === k} onChange={() => setKind(k)} />
            <span>{k === "all" ? "All" : elements[k]}</span>
          </label>
        ))}
      </fieldset>

      <ul className="sd-grid">
        {shown.map((s, i) => (
          <li key={s.src} className="sd-card">
            <button type="button" className="sd-sheet" onClick={(e) => open(i, e)} aria-label={`Open ${s.title} full size`}>
              <Image src={`/drawings/${s.src}.webp`} alt={alt(s)} width={s.size[0]} height={s.size[1]} sizes="(max-width: 800px) 92vw, (max-width: 1200px) 46vw, 31vw" />
              <span className="sd-open" aria-hidden="true">Open full size</span>
            </button>
            <p className="sd-kind">{elements[s.element]}</p>
            <h3>{s.title}</h3>
            <p className="sd-proj">
              {s.slug ? <Link href={`/projects/${s.slug}`}>{s.project}</Link> : s.project}, {s.place}
            </p>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        className="sd-view"
        aria-label={cur ? cur.title : "Drawing"}
        data-lenis-prevent
        onKeyDown={key}
        onClose={() => {
          setAt(null);
          window.__lenis?.start();
          opener.current?.focus();
        }}
      >
        {cur && (
          <>
            <div className="sd-bar">
              <p>
                <strong>{cur.title}</strong>
                <span>{cur.project}, {cur.place}</span>
              </p>
              <span className="sd-count">{at! + 1} / {shown.length}</span>
              <button type="button" onClick={toggleZoom}>{zoom ? "Fit to screen" : "Zoom in"}</button>
              <button type="button" onClick={() => go(-1)} aria-label="Previous drawing">←</button>
              <button type="button" onClick={() => go(1)} aria-label="Next drawing">→</button>
              <button type="button" className="sd-close" onClick={() => setAt(null)} aria-label="Close">✕</button>
            </div>
            <div ref={stage} className={zoom ? "sd-stage is-zoom" : "sd-stage"} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => (drag.current = null)}>
              <Image
                key={cur.src}
                src={`/drawings/${cur.src}.webp`}
                alt={alt(cur)}
                width={cur.size[0]}
                height={cur.size[1]}
                unoptimized
                draggable={false}
                style={zoom ? { width: cur.size[0], height: cur.size[1] } : undefined}
              />
            </div>
            <p className="sd-hint">{zoom ? "Drag to move around. Tap or click to fit the whole sheet." : "Tap or click anywhere on the sheet to zoom in there."}</p>
          </>
        )}
      </dialog>
    </>
  );
}
