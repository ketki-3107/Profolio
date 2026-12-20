"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { COVER, EASE_COVER } from "@/lib/constants";
import Doodle from "./Doodle";
import Lock, { type LockState } from "./Lock";
import { AboutLeftPage, AboutRightPage } from "./pages/AboutSpread";

export type CoverPhase = "closed" | "unlocking" | "opening" | "open";

interface CoverProps {
  phase: CoverPhase;
  reducedMotion: boolean;
  /** On narrow screens keep the right page centred while the cover swings away. */
  keepCentered?: boolean;
}

const LOCK_STATE: Record<CoverPhase, LockState> = {
  closed: "locked",
  unlocking: "turning",
  opening: "released",
  open: "released",
};

/** Small brass triangle guarding a cover corner. */
function CornerGuard({ className }: { className: string }) {
  return (
    <span
      aria-hidden="true"
      className={`brass absolute size-[2.2em] ${className}`}
      style={{ clipPath: "polygon(0 0, 100% 0, 0 100%)" }}
    />
  );
}

/**
 * The diary on the desk. The stage is always two pages wide: the cover sits on
 * the right half and is hinged on the spine (its left edge). While closed, the
 * whole stage shifts left by half a page so the single cover looks centred.
 * Opening rotates the cover -180deg; its back face *is* the left page.
 *
 * Sizing uses a single CSS variable (--page-w) and `em`-based children so the
 * whole book scales as one object.
 */
export default function Cover({ phase, reducedMotion, keepCentered = false }: CoverProps) {
  const isOpenish = phase === "opening" || phase === "open";
  const openS = reducedMotion ? 0 : COVER.openS;

  return (
    <motion.div
      className="relative"
      style={{
        width: "calc(var(--page-w) * 2)",
        height: "var(--page-h)",
        perspective: COVER.perspectivePx,
        fontSize: "calc(var(--page-w) / 26)",
      }}
      initial={false}
      animate={{ x: isOpenish && !keepCentered ? "0%" : COVER.closedShift }}
      transition={{ duration: openS, ease: EASE_COVER }}
    >
      {/* Page block (right half): leather case with the first right page */}
      <div className="leather absolute inset-y-0 right-0 w-1/2 rounded-r-md shadow-[0_2em_3em_rgb(0_0_0/0.6)]">
        <div
          className="paper absolute inset-[0.7em] left-0 rounded-r-sm p-[2em] pl-[2.2em]"
          // Gutter shadow next to the spine + stacked page edges on the fore-edge.
          style={{
            backgroundImage:
              "linear-gradient(90deg, rgb(60 40 20 / 0.22) 0%, transparent 9%), var(--grain-paper)",
            boxShadow:
              "inset 0 0 40px rgb(120 90 40 / 0.18), 1px 0 0 #e8dcc4, 2px 0 0 #d9cbb0, 3px 0 0 #e8dcc4, 4px 0 0 #cdbd9f",
          }}
          aria-hidden={!isOpenish}
        >
          <AboutRightPage revealed={phase === "open"} />
        </div>

        {/* Ribbon bookmark peeking out below the pages */}
        <span
          aria-hidden="true"
          className="absolute -bottom-[2.6em] left-[18%] h-[4em] w-[0.9em] bg-[#7a1f2b]"
          style={{ clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 82%, 0 100%)" }}
        />
      </div>

      {/* The cover, hinged on the spine */}
      <motion.div
        className="absolute inset-y-0 right-0 w-1/2"
        style={{ transformOrigin: "0% 50%", transformStyle: "preserve-3d", zIndex: 10 }}
        initial={false}
        animate={{ rotateY: isOpenish ? COVER.openDeg : 0 }}
        transition={{ duration: openS, ease: EASE_COVER }}
      >
        {/* Front face */}
        <div
          className="leather stitched absolute inset-0 flex flex-col items-center justify-center rounded-r-md px-[3em] text-center shadow-[0_2em_3em_rgb(0_0_0/0.65)]"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
          aria-hidden={isOpenish}
        >
          {/* Spine crease */}
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 w-[1.6em] bg-gradient-to-r from-black/50 to-transparent"
          />
          <CornerGuard className="right-0 top-0 rotate-90" />
          <CornerGuard className="bottom-0 right-0 rotate-180" />

          <Doodle name="moon" className="size-[2.6em] text-brass/80" />
          <h1 className="gold-emboss mt-[0.8em] font-hand text-[3em] leading-[1.05]">
            {profile.name}&apos;s
            <br />
            Night Diary
          </h1>
          <span aria-hidden="true" className="mt-[1em] h-px w-[40%] bg-brass/50" />
          <p className="gold-emboss mt-[1em] font-ui text-[0.75em] uppercase tracking-[0.35em]">
            {profile.tagline}
          </p>

          <Lock state={LOCK_STATE[phase]} reducedMotion={reducedMotion} />
        </div>

        {/* Back face = inside of the cover = the left page once open */}
        <div
          className="leather absolute inset-0 rounded-l-md"
          style={{
            transform: "rotateY(180deg)",
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
          }}
          aria-hidden={!isOpenish}
        >
          <div
            className="paper absolute inset-[0.7em] right-0 rounded-l-sm p-[2em] pr-[2.2em]"
            style={{
              backgroundImage:
                "linear-gradient(270deg, rgb(60 40 20 / 0.22) 0%, transparent 9%), var(--grain-paper)",
            }}
          >
            <AboutLeftPage />
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
