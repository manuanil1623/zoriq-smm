import React, { useEffect, useRef } from "react";

export const PointerGlowAndBlur: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const gl = glowRef.current;
    if (!gl) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let px = window.innerWidth / 2;
    let py = window.innerHeight * 0.35;
    let cx = px;
    let cy = py;

    const onMove = (e: PointerEvent | TouchEvent) => {
      const p = "touches" in e ? e.touches[0] : e;
      if (!p) return;
      px = p.clientX;
      py = p.clientY;
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("touchmove", onMove, { passive: true });

    const smoothstep = (a: number, b: number, x: number) => {
      const clamped = Math.min(1, Math.max(0, (x - a) / (b - a)));
      return clamped * clamped * (3 - 2 * clamped);
    };

    let rafId = 0;
    const tick = () => {
      const vh = window.innerHeight;
      cx += (px - cx) * 0.08;
      cy += (py - cy) * 0.08;
      gl.style.setProperty("--x", `${cx}px`);
      gl.style.setProperty("--y", `${cy}px`);

      if (!reduced) {
        const els = document.querySelectorAll<HTMLElement>(".bl");
        for (const el of els) {
          const r = el.getBoundingClientRect();
          const d =
            Math.abs(r.top + r.height / 2 - vh / 2) /
            (vh / 2 + Math.min(r.height, vh) / 2);
          const t = smoothstep(0.55, 1.08, d);
          const b = t * 12;
          const v = b.toFixed(1);
          if (el.dataset.blState !== v) {
            el.dataset.blState = v;
            el.style.filter = t < 0.01 ? "none" : `blur(${v}px)`;
            el.style.opacity = (1 - t * 0.78).toFixed(2);
            el.style.transform =
              t < 0.01 ? "none" : `scale(${(1 - t * 0.04).toFixed(3)})`;
          }
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, []);

  return <div ref={glowRef} className="glow" aria-hidden="true" />;
};
