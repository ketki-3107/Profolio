"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { ATMOSPHERE, COVER, MEDIA_MOBILE } from "@/lib/constants";
import { profile } from "@/data/content";
import Cover, { type CoverPhase } from "./Cover";
import LampGlow from "./LampGlow";

// The flip book touches `window`, so it is loaded only in the browser.
const Diary = dynamic(() => import("./Diary"), { ssr: false });

/**
 * True once the opening has played in this page load. Module state, not web
 * storage: a full reload plays the opening again, client-side navigation does not.
 */
let openedThisVisit = false;

const S_TO_MS = 1000;
const SWAP_S = 0.35;

/**
 * Home page. The diary opens by itself on arrival: the closed cover shows for
 * a moment, the clasp releases, and the cover swings open onto the first
 * spread (About, or the spread named in the URL hash). Music is not started
 * here; the speaker button in the corner starts it, as browsers require a
 * click before playing sound.
 */
export default function DiaryStage() {
  const reducedMotion = useReducedMotion();
  const isMobile = useMediaQuery(MEDIA_MOBILE);
  const [phase, setPhase] = useState<CoverPhase>("closed");

  useEffect(() => {
    // Coming back to the home page inside the same visit: show the open diary
    // at once instead of replaying the cover animation.
    if (openedThisVisit) {
      const t = window.setTimeout(() => setPhase("open"), 0);
      return () => window.clearTimeout(t);
    }
    if (reducedMotion) {
      // No animation: open straight away (timer keeps the update out of the effect body).
      const t = window.setTimeout(() => {
        openedThisVisit = true;
        setPhase("open");
      }, 0);
      return () => window.clearTimeout(t);
    }
    const turnMs = COVER.lockTurnS * S_TO_MS;
    const dropMs = COVER.claspDropS * S_TO_MS;
    const openMs = COVER.openS * S_TO_MS;
    const delay = ATMOSPHERE.autoOpenDelayMs;
    const timers = [
      window.setTimeout(() => setPhase("unlocking"), delay),
      window.setTimeout(() => setPhase("opening"), delay + turnMs),
      window.setTimeout(
        () => {
          openedThisVisit = true;
          setPhase("open");
        },
        delay + turnMs + dropMs + openMs,
      ),
    ];
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reducedMotion]);

  return (
    <>
      <LampGlow />
      <main className="book-size relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 pb-16 pt-24">
        {/* Large soft-focus name behind the book */}
        <p
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[9vh] select-none text-center font-ui text-[13vw] font-semibold leading-none tracking-tight text-ink-faded/25 blur-[6px]"
        >
          {profile.name}
        </p>

        <AnimatePresence mode="wait" initial={false}>
          {phase === "open" ? (
            <motion.div
              key="diary"
              className="w-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : SWAP_S }}
            >
              <Diary />
            </motion.div>
          ) : (
            <motion.div
              key="cover"
              className="flex flex-col items-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reducedMotion ? 0 : SWAP_S }}
            >
              <Cover phase={phase} reducedMotion={reducedMotion} keepCentered={isMobile} />
            </motion.div>
          )}
        </AnimatePresence>

        <p className="sr-only" aria-live="polite">
          {phase === "open" ? "The diary is open." : ""}
        </p>

        <Link
          href="/experience"
          className="fixed bottom-6 left-5 z-30 font-ui text-xs tracking-[0.2em] text-paper-cream/60 underline-offset-4 transition hover:text-lamp-amber hover:underline"
        >
          skip the diary, view details &rarr;
        </Link>
      </main>
    </>
  );
}
