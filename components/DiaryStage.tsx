"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { profile } from "@/data/content";
import LampGlow from "./LampGlow";

// The flip book touches `window`, so it is loaded only in the browser.
const Diary = dynamic(() => import("./Diary"), { ssr: false });

/**
 * Home page. The diary is open from the start, on the About spread. Music is not
 * started here; the speaker button in the corner starts it, as browsers require
 * a click before playing sound.
 */
export default function DiaryStage() {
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

        <div className="w-full">
          <Diary />
        </div>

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
