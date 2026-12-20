"use client";

import { motion } from "framer-motion";
import { COVER } from "@/lib/constants";

export type LockState = "locked" | "turning" | "released";

interface LockProps {
  state: LockState;
  reducedMotion: boolean;
}

/**
 * Brass clasp that straps the diary shut. It is a native <button>, so Enter
 * and Space work for free. Sequence: the keyhole turns, then the whole clasp
 * (strap + plate) drops off the cover.
 */
export default function Lock({ state, reducedMotion }: LockProps) {
  const turnS = reducedMotion ? 0 : COVER.lockTurnS;
  const dropS = reducedMotion ? 0 : COVER.claspDropS;

  return (
    <div className="absolute right-[-0.9em] top-1/2 z-20 -translate-y-1/2">
      <motion.div
        className="flex items-center"
        initial={false}
        animate={
          state === "released"
            ? { y: COVER.claspDropPx, rotate: COVER.claspDropDeg, opacity: 0 }
            : { y: 0, rotate: 0, opacity: 1 }
        }
        transition={{ duration: dropS, ease: "easeIn" }}
        style={{ transformOrigin: "100% 50%" }}
      >
        {/* Leather strap wrapping over the fore-edge of the book */}
        <div
          aria-hidden="true"
          className="leather h-[3.2em] w-[5.5em] rounded-l-md border-y border-l border-black/40"
          style={{
            boxShadow: "inset 0 0 0 0.2em rgb(0 0 0 / 0.15), -0.2em 0.3em 0.6em rgb(0 0 0 / 0.5)",
          }}
        >
          <div className="mx-[0.35em] mt-[0.35em] h-[calc(100%-0.7em)] rounded-l border border-dashed border-brass/50" />
        </div>

        <div
          aria-hidden="true"
          className="brass -ml-[2.6em] grid size-[4.2em] place-items-center rounded-full"
        >
          <motion.svg
            viewBox="0 0 40 40"
            className="size-[2.4em]"
            aria-hidden="true"
            initial={false}
            animate={{ rotate: state === "locked" ? 0 : COVER.lockTurnDeg }}
            transition={{ duration: turnS, ease: "easeInOut" }}
          >
            {/* Turning dial with keyhole */}
            <circle cx="20" cy="20" r="17" fill="none" stroke="#5a4321" strokeWidth="1.5" />
            <circle cx="20" cy="20" r="13" fill="url(#dial)" stroke="#6e5229" strokeWidth="1" />
            <circle cx="20" cy="16.5" r="3.6" fill="#1c130a" />
            <path d="M18.2 18.5h3.6l1.2 8h-6z" fill="#1c130a" />
            <defs>
              <radialGradient id="dial" cx="35%" cy="30%" r="80%">
                <stop offset="0%" stopColor="#f2d9a0" />
                <stop offset="60%" stopColor="#b08d57" />
                <stop offset="100%" stopColor="#6e5229" />
              </radialGradient>
            </defs>
          </motion.svg>
        </div>
      </motion.div>
    </div>
  );
}
