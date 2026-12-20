"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AUDIO } from "@/lib/constants";
import { useMusic } from "./AudioProvider";

function SpeakerIcon({ muted }: { muted: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
      {muted ? (
        <path d="M16 9.5l5 5M21 9.5l-5 5" />
      ) : (
        <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
      )}
    </svg>
  );
}

const iconBtn =
  "grid size-8 place-items-center rounded-full text-paper-cream/80 transition hover:bg-white/10 hover:text-lamp-amber";

/**
 * Floating music control (bottom-right): a round mute/unmute button plus a
 * small panel with the current song, prev/next and a volume slider.
 */
export default function AudioToggle() {
  const music = useMusic();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const silent = music.muted || music.status !== "playing";

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 font-ui">
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            role="group"
            aria-label="Music settings"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            className="w-64 rounded-xl border border-white/10 bg-night-navy/90 p-4 text-paper-cream shadow-2xl shadow-black/60 backdrop-blur"
          >
            <p className="text-[10px] uppercase tracking-[0.3em] text-paper-cream/50">
              Now playing
            </p>
            <p className="mt-1 truncate font-hand text-2xl text-lamp-amber">
              {music.track?.title ?? "No songs added"}
            </p>
            <p className="truncate text-xs text-paper-cream/60">{music.track?.artist}</p>
            {music.status === "unavailable" && (
              <p className="mt-2 text-xs text-lamp-amber/80">
                Couldn&apos;t play this file. Add it to /public/audio.
              </p>
            )}

            <div className="mt-3 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={music.prev}
                className={iconBtn}
                aria-label="Previous song"
                disabled={music.trackCount < 2}
              >
                ‹‹
              </button>
              <button
                type="button"
                onClick={music.toggleMute}
                className={iconBtn}
                aria-label={silent ? "Play music" : "Mute music"}
              >
                <SpeakerIcon muted={silent} />
              </button>
              <button
                type="button"
                onClick={music.next}
                className={iconBtn}
                aria-label="Next song"
                disabled={music.trackCount < 2}
              >
                ››
              </button>
            </div>

            <label className="mt-3 flex items-center gap-3 text-xs text-paper-cream/70">
              <span>Volume</span>
              <input
                type="range"
                min={0}
                max={1}
                step={AUDIO.volumeStep}
                value={music.volume}
                onChange={(e) => music.setVolume(Number(e.target.value))}
                className="h-1 flex-1 cursor-pointer accent-lamp-amber"
                aria-valuetext={`${Math.round(music.volume * 100)}%`}
              />
              <span className="w-8 text-right tabular-nums">{Math.round(music.volume * 100)}</span>
            </label>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={panelId}
          aria-label="Music settings"
          className="grid size-9 place-items-center rounded-full border border-white/15 bg-night-navy/80 text-paper-cream/70 backdrop-blur transition hover:text-lamp-amber"
        >
          <svg
            viewBox="0 0 24 24"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="10" cy="17" r="2" />
          </svg>
        </button>
        <button
          type="button"
          onClick={music.toggleMute}
          aria-label={silent ? "Play music" : "Mute music"}
          aria-pressed={!silent}
          className="grid size-14 place-items-center rounded-full border border-white/15 bg-[#14161f] text-paper-cream shadow-xl shadow-black/60 transition hover:scale-105 hover:text-lamp-amber"
        >
          <SpeakerIcon muted={silent} />
        </button>
      </div>
    </div>
  );
}
