"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ATMOSPHERE, seeded } from "@/lib/constants";

const lerp = (min: number, max: number, t: number) => min + (max - min) * t;

/* Deterministic (seeded) so server and client markup match. */
const LEAVES = Array.from({ length: ATMOSPHERE.leafCount }, (_, i) => ({
  left: `${(seeded(i, 11) * 100).toFixed(2)}%`,
  size: Math.round(lerp(10, 20, seeded(i, 12))),
  duration: `${lerp(ATMOSPHERE.leafMinS, ATMOSPHERE.leafMaxS, seeded(i, 13)).toFixed(1)}s`,
  // Negative delay = already mid-fall on first paint, no empty sky at load.
  delay: `-${(seeded(i, 14) * ATMOSPHERE.leafMaxS).toFixed(1)}s`,
  sway: `${Math.round(lerp(-80, 80, seeded(i, 15)))}px`,
  opacity: lerp(0.25, 0.6, seeded(i, 16)).toFixed(2),
  // Mostly moonlit blue-ink leaves, a few amber ones catching lamp light.
  color: seeded(i, 17) > 0.75 ? "var(--color-lamp-amber)" : "var(--color-ink-faded)",
}));

const FIREFLIES = Array.from({ length: ATMOSPHERE.fireflyCount }, (_, i) => ({
  left: `${(seeded(i, 21) * 100).toFixed(2)}%`,
  top: `${lerp(25, 95, seeded(i, 22)).toFixed(2)}%`,
  size: Math.round(lerp(3, 6, seeded(i, 23))),
  drift: `${lerp(ATMOSPHERE.fireflyMinS, ATMOSPHERE.fireflyMaxS, seeded(i, 24)).toFixed(1)}s`,
  glow: `${lerp(2, 5, seeded(i, 25)).toFixed(1)}s`,
  delay: `-${(seeded(i, 26) * ATMOSPHERE.fireflyMaxS).toFixed(1)}s`,
  dx: `${Math.round(lerp(20, 70, seeded(i, 27)))}px`,
  dy: `${Math.round(lerp(15, 50, seeded(i, 28)))}px`,
}));

/** Hand-drawn style leaf silhouette with a centre vein. */
function Leaf({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{ color }}>
      <path d="M12 2C6 7 5 14 12 22c7-8 6-15 0-20z" fill="currentColor" />
      <path d="M12 5v15" stroke="rgb(11 16 32 / 0.5)" strokeWidth="1" fill="none" />
    </svg>
  );
}

/**
 * Night atmosphere over the desk: slowly falling leaves and glowing fireflies.
 * Pure CSS animation (GPU transforms only). Not rendered at all when the
 * visitor prefers reduced motion.
 */
export default function FireflyLayer() {
  const reducedMotion = useReducedMotion();
  if (reducedMotion) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[2] overflow-hidden">
      {LEAVES.map((l, i) => (
        <span
          key={`leaf-${i}`}
          className="absolute top-0"
          style={
            {
              left: l.left,
              animation: `leaf-fall ${l.duration} linear ${l.delay} infinite`,
              "--leaf-sway": l.sway,
              "--leaf-opacity": l.opacity,
              opacity: 0,
            } as React.CSSProperties
          }
        >
          <Leaf size={l.size} color={l.color} />
        </span>
      ))}

      {FIREFLIES.map((f, i) => (
        <span
          key={`ff-${i}`}
          className="absolute"
          style={
            {
              left: f.left,
              top: f.top,
              animation: `firefly-drift ${f.drift} ease-in-out ${f.delay} infinite`,
              "--ff-dx": f.dx,
              "--ff-dy": f.dy,
            } as React.CSSProperties
          }
        >
          <span
            className="block rounded-full bg-lamp-amber"
            style={{
              width: f.size,
              height: f.size,
              boxShadow: `0 0 ${f.size * 3}px ${f.size}px rgb(255 207 122 / 0.45)`,
              animation: `firefly-glow ${f.glow} ease-in-out ${f.delay} infinite`,
            }}
          />
        </span>
      ))}
    </div>
  );
}
