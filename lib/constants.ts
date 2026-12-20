/** Central place for tunable numbers so components contain no magic values. */

export const BREAKPOINT_MOBILE_PX = 768;
export const MEDIA_MOBILE = `(max-width: ${BREAKPOINT_MOBILE_PX - 1}px)`;
export const MEDIA_REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
export const MEDIA_COARSE_POINTER = "(pointer: coarse)";

/** Diary spreads, in reading order. `hash` drives URL sync and bookmark tabs. */
export const SPREADS = [
  { hash: "about", label: "About", caption: "ABOUT ME" },
  { hash: "journey", label: "Journey", caption: "THE JOURNEY" },
  { hash: "skills", label: "Skills", caption: "SKILLS" },
  { hash: "memories", label: "Memories", caption: "MEMORIES" },
] as const;

export type SpreadHash = (typeof SPREADS)[number]["hash"];

export const NAV_LINKS = [
  { label: "about", href: "/#about-me" },
  { label: "experience", href: "/experience" },
  { label: "projects", href: "/projects" },
  { label: "gallery", href: "/gallery" },
] as const;

/** Page-flip tuning (StPageFlip). Flip time stays within 700-900ms. */
export const FLIP = {
  timeMs: 800,
  shadowOpacity: 0.45,
  pageWidth: 520,
  pageHeight: 700,
  minWidth: 200,
  maxWidth: 640,
  minHeight: 420,
  maxHeight: 860,
  swipeDistancePx: 30,
} as const;

export const AUDIO = {
  defaultVolume: 0.25,
  fadeInMs: 2000,
  fadeStepMs: 50,
  muteFadeMs: 500,
  trackFadeMs: 800,
  volumeStep: 0.05,
} as const;

export const ATMOSPHERE = {
  starCount: 28,
  fireflyMin: 8,
  fireflyMax: 14,
  fireflyCount: 12,
  /** Falling leaves/petals drifting down the desk. */
  leafCount: 16,
  leafMinS: 14,
  leafMaxS: 26,
  fireflyMinS: 9,
  fireflyMaxS: 18,
  lampRadiusPx: 320,
  /** Pause on arrival before the diary opens by itself. */
  autoOpenDelayMs: 900,
} as const;

/** Deterministic pseudo-random so server and client render identical markup. */
export function seeded(index: number, salt = 1): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Cover + lock choreography (seconds, Framer Motion units).
 * Sequence: key turns -> clasp drops -> cover swings open.
 */
export const COVER = {
  lockTurnS: 0.45,
  lockTurnDeg: 90,
  claspDropS: 0.55,
  claspDropPx: 140,
  claspDropDeg: 28,
  openS: 1.5,
  openDeg: -180,
  /** Closed cover is centred by shifting the 2-page stage left by half a page. */
  closedShift: "-25%",
  perspectivePx: 2200,
  /** Synthesised click (used when no click.mp3 is configured). */
  clickHz: 1800,
  clickS: 0.06,
  clickGain: 0.25,
} as const;

/** Cubic-bezier for a heavy cover that eases in, then settles. */
export const EASE_COVER = [0.65, 0, 0.25, 1] as const;

/** Hand-drawn underline "pen stroke" timings (seconds). */
export const PEN = {
  strokeS: 0.7,
  secondStrokeS: 0.5,
  secondStrokeDelayS: 0.6,
  /** Delay between each skill's pen underline. */
  skillStaggerS: 0.08,
} as const;

/**
 * Page index of each spread's left page in the flip book (cover = index 0).
 * Must match the page order built in components/Diary.tsx.
 */
export const SPREAD_START: Record<SpreadHash, number> = {
  about: 1,
  journey: 3,
  skills: 5,
  memories: 7,
};

export function isSpreadHash(value: string): value is SpreadHash {
  return SPREADS.some((s) => s.hash === value);
}

/** One memory per page: each picture or certificate gets its own page. */
export const MEMORIES_PER_PAGE = 1;

/** Book extras (size itself comes from the .book-size CSS variables). */
export const BOOK = {
  /** Edge-thickness bars: max px per side, shown as pages are read. */
  maxEdgePx: 6,
} as const;
