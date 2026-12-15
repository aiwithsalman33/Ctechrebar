"use client";

import { useEffect, useRef, useState } from "react";
import type { Joint } from "@/lib/three/joint";

export default function JointViewer() {
  const ref = useRef<HTMLCanvasElement>(null);
  const joint = useRef<Joint | null>(null);
  const [solid, setSolid] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (joint.current) joint.current.solidTo = solid ? 1 : 0;
  }, [solid]);

  useEffect(() => {
    const c = ref.current!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alive = true;
    let raf = 0;
    let last = 0;
    let seen = false;
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (seen) joint.current?.render(dt);
    };
    const io = new IntersectionObserver(([e]) => (seen = e.isIntersecting));
    io.observe(c);
    let from: [number, number] | null = null;
    const down = (e: PointerEvent) => {
      from = [e.clientX, e.clientY];
      c.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!from) return;
      joint.current?.drag(e.clientX - from[0], e.pointerType === "mouse" ? e.clientY - from[1] : 0);
      from = [e.clientX, e.clientY];
    };
    const up = () => (from = null);
    const key = (e: KeyboardEvent) => {
      const d = { ArrowLeft: [40, 0], ArrowRight: [-40, 0], ArrowUp: [0, 40], ArrowDown: [0, -40] }[e.key];
      if (!d) return;
      e.preventDefault();
      joint.current?.drag(d[0], d[1]);
    };
    const size = () => joint.current?.resize();
    c.addEventListener("pointerdown", down);
    c.addEventListener("pointermove", move);
    c.addEventListener("pointerup", up);
    c.addEventListener("pointercancel", up);
    c.addEventListener("keydown", key);
    addEventListener("resize", size);
    import("@/lib/three/joint")
      .then(({ Joint }) => {
        if (!alive) return;
        joint.current = new Joint(c, still);
        raf = requestAnimationFrame(tick);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      c.removeEventListener("pointerdown", down);
      c.removeEventListener("pointermove", move);
      c.removeEventListener("pointerup", up);
      c.removeEventListener("pointercancel", up);
      c.removeEventListener("keydown", key);
      removeEventListener("resize", size);
      joint.current?.dispose();
      joint.current = null;
    };
  }, []);

  return (
    <div className="joint">
      <canvas ref={ref} tabIndex={0} role="img" aria-label="3D model of the reinforcement where a column and four beams meet. Use the arrow keys to turn it." hidden={failed} />
      {failed && <p className="fine">Your browser could not start the 3D view.</p>}
      <div className="joint-bar">
        <button type="button" className="btn btn-light" aria-pressed={solid} onClick={() => setSolid(!solid)}>{solid ? "Take the concrete away" : "Add the concrete"}</button>
        <p className="fine">Drag to turn it. Sample joint, for illustration.</p>
      </div>
    </div>
  );
}
