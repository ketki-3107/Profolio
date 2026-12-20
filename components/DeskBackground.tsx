import { ATMOSPHERE, seeded } from "@/lib/constants";

const STARS = Array.from({ length: ATMOSPHERE.starCount }, (_, i) => ({
  left: `${(seeded(i, 1) * 36).toFixed(2)}%`, // clustered in the top-right corner
  top: `${(seeded(i, 2) * 30).toFixed(2)}%`,
  size: 1 + Math.round(seeded(i, 3) * 2),
  delay: `${(seeded(i, 4) * 4).toFixed(2)}s`,
}));

/** Fixed full-screen desk with a few twinkling stars. Decorative only. */
export default function DeskBackground() {
  return (
    <div aria-hidden="true" className="desk fixed inset-0 z-0 overflow-hidden">
      <div className="absolute right-0 top-0 h-[40vh] w-[40vw] min-h-48 min-w-48">
        {STARS.map((s, i) => (
          <span
            key={i}
            className="absolute animate-twinkle rounded-full bg-paper-cream"
            style={{
              left: s.left,
              top: s.top,
              width: s.size,
              height: s.size,
              animationDelay: s.delay,
            }}
          />
        ))}
      </div>
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgb(0 0 0 / 0.55) 100%)",
        }}
      />
    </div>
  );
}
