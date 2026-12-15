"use client";

import Image from "next/image";
import { useRef } from "react";

type Props = {
  src: string;
  alt: string;
  size: [number, number];
  sizes: string;
  focus?: string;
  /** hover: the parent link scans the photo. lens: the cursor looks through it, after one scan on arrival */
  mode?: "hover" | "lens" | "still";
  eager?: boolean;
  className?: string;
};

/** A client photo with its film negative underneath */
export default function Photo({ src, alt, size, sizes, focus, mode = "hover", eager, className = "" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (e: React.PointerEvent) => {
    if (mode !== "lens" || e.pointerType !== "mouse") return;
    const b = ref.current!.getBoundingClientRect();
    ref.current!.style.setProperty("--x", `${e.clientX - b.left}px`);
    ref.current!.style.setProperty("--y", `${e.clientY - b.top}px`);
  };
  const film = `/photos/film/${src}.jpg`;
  return (
    <div ref={ref} className={`photo photo-${mode} ${className}`} style={{ "--focus": focus ?? "50% 50%" } as React.CSSProperties} onPointerMove={move}>
      <Image src={`/photos/${src}.jpg`} alt={alt} width={size[0]} height={size[1]} sizes={sizes} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : undefined} />
      {mode !== "still" && (
        <div className="film" aria-hidden="true">
          <Image src={film} alt="" width={size[0]} height={size[1]} sizes={sizes} loading={eager ? "eager" : "lazy"} />
        </div>
      )}
      {mode === "lens" && (
        <div className="film film-lens" aria-hidden="true">
          <Image src={film} alt="" width={size[0]} height={size[1]} sizes={sizes} loading="lazy" />
        </div>
      )}
      {mode !== "still" && <i className="scanline" aria-hidden="true" />}
    </div>
  );
}
