"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/content";
import { PEN } from "@/lib/constants";

/** Pin marker drawn in pen, used next to the sketch caption. */
function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="size-[1.4em] shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      aria-hidden="true"
    >
      <path d="M12 22s-7-7.2-7-12.5A7 7 0 0 1 19 9.5C19 14.8 12 22 12 22z" />
      <circle cx="12" cy="9.5" r="2.6" />
    </svg>
  );
}

/** Left page: pen-ink portrait with a pinned location + date caption. */
export function AboutLeftPage() {
  return (
    <div className="flex h-full flex-col">
      <div
        className="relative flex-1"
        // Soft vignette so the sketch fades into the paper like ink on a page.
        style={{
          maskImage: "radial-gradient(ellipse 70% 72% at 50% 46%, #000 60%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 72% at 50% 46%, #000 60%, transparent 100%)",
        }}
      >
        <Image
          src={profile.portraitSketch}
          alt="Pen sketch of me at my desk at night: a laptop with code and a neural-net diagram, a cup of chai, a stack of AI and ML books, and a notebook with an AI/ML project checklist"
          fill
          priority
          sizes="(max-width: 768px) 45vw, 440px"
          className="object-contain"
        />
      </div>
      <div className="ink mt-[0.6em] text-[1.25em] leading-tight">
        <p className="flex items-center gap-[0.3em]">
          <PinIcon />
          <span className="border-b border-ink-blue/70 pb-[0.1em]">{profile.location}</span>
        </p>
        <p className="ml-[1.7em] mt-[0.4em] inline-block border-b border-ink-blue/70 pb-[0.1em]">
          {profile.portraitDate}
        </p>
      </div>
    </div>
  );
}

interface AboutRightPageProps {
  /** Starts the pen-stroke underline once the page is visible. */
  revealed: boolean;
}

/** Right page: the quote with a hand-drawn underline, then the intro. */
export function AboutRightPage({ revealed }: AboutRightPageProps) {
  return (
    <div className="flex h-full flex-col pt-[1.5em]">
      <h2 className="sr-only">About me</h2>
      <blockquote className="ink text-[1.55em] leading-snug">{profile.quote}</blockquote>
      <svg
        viewBox="0 0 120 16"
        className="mt-[0.3em] w-[45%] text-ink-blue"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <motion.path
          d="M2 6c30-3 70-3 112-1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: revealed ? 1 : 0 }}
          transition={{ duration: PEN.strokeS, ease: "easeOut" }}
        />
        <motion.path
          d="M12 13c22-2 44-2 60-1"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: revealed ? 1 : 0 }}
          transition={{
            duration: PEN.secondStrokeS,
            delay: PEN.secondStrokeDelayS,
            ease: "easeOut",
          }}
        />
      </svg>
      <p className="mt-[1.4em] font-body text-[1.05em] leading-relaxed text-[#2a2520]">
        {profile.longBio}
      </p>
      <p className="mt-auto pb-[1em] text-right font-hand-alt text-[0.95em] text-ink-faded">
        {profile.tagline}
      </p>
    </div>
  );
}

/** Full About spread for the flip book (wired up in Phase 3/4). */
export default function AboutSpread() {
  return null;
}
