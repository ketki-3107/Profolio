"use client";

import { useEffect, useRef } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ATMOSPHERE, MEDIA_COARSE_POINTER } from "@/lib/constants";

/**
 * Warm amber halo over the desk that follows the cursor. On touch devices or
 * with reduced motion it stays still, centred behind the diary.
 * Position is written straight to the DOM in a rAF so mouse moves never
 * re-render React.
 */
export default function LampGlow() {
  const ref = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const coarsePointer = useMediaQuery(MEDIA_COARSE_POINTER);
  const follows = !reducedMotion && !coarsePointer;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!follows) {
      el.style.setProperty("--lamp-x", "50%");
      el.style.setProperty("--lamp-y", "50%");
      return;
    }

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--lamp-x", `${e.clientX}px`);
        el.style.setProperty("--lamp-y", `${e.clientY}px`);
      });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
    };
  }, [follows]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
      style={{
        background: `radial-gradient(${ATMOSPHERE.lampRadiusPx}px circle at var(--lamp-x, 50%) var(--lamp-y, 50%), rgb(255 207 122 / 0.16) 0%, rgb(255 207 122 / 0.06) 45%, transparent 100%)`,
      }}
    />
  );
}
