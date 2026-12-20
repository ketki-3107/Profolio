"use client";

import { forwardRef, useCallback, useEffect, useRef, useState, type ReactElement } from "react";
import HTMLFlipBook from "react-pageflip";
import { achievements, profile, type Achievement } from "@/data/content";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  BOOK,
  FLIP,
  MEMORIES_PER_PAGE,
  SPREADS,
  SPREAD_START,
  isSpreadHash,
  type SpreadHash,
} from "@/lib/constants";
import BookmarkTabs from "./BookmarkTabs";
import Page from "./Page";
import BackPage from "./pages/BackPage";
import { AboutLeftPage, AboutRightPage } from "./pages/AboutSpread";
import { JourneyPage } from "./pages/JourneySpread";
import { MemoriesPage } from "./pages/MemoriesSpread";
import { SkillsLeftPage, SkillsRightPage } from "./pages/SkillsSpread";

/** Minimal slice of the StPageFlip API we use. */
interface FlipApi {
  flip(page: number): void;
  flipNext(): void;
  flipPrev(): void;
  getCurrentPageIndex(): number;
  turnToPage(page: number): void;
}
interface BookHandle {
  pageFlip: () => FlipApi | undefined;
}

/** Hard leather front cover (page 0), seen when flipping all the way back. */
const LeatherCover = forwardRef<HTMLDivElement>(function LeatherCover(_, ref) {
  return (
    <div
      ref={ref}
      data-density="hard"
      className="leather stitched flex h-full w-full flex-col items-center justify-center rounded-r-md p-[3em] text-center"
    >
      <p className="gold-emboss font-hand text-[3em] leading-[1.05]">
        {profile.name}&apos;s
        <br />
        Night Diary
      </p>
      <p className="gold-emboss mt-[1em] font-ui text-[0.75em] uppercase tracking-[0.35em]">
        {profile.tagline}
      </p>
    </div>
  );
});

function chunk<T>(list: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
}

/**
 * Builds the page list once. With showCover, spreads are [0], [1,2], [3,4]...
 * so odd indices are left pages. Order must match SPREAD_START.
 */
function buildPages(): ReactElement[] {
  const pages: ReactElement[] = [];
  const sideOf = (i: number): "left" | "right" => (i % 2 === 1 ? "left" : "right");

  pages.push(<LeatherCover key="cover" />);
  pages.push(
    <Page key="about-l" side="left" number={1}>
      <AboutLeftPage />
    </Page>,
  );
  pages.push(
    <Page key="about-r" side="right" number={2}>
      <AboutRightPage revealed />
    </Page>,
  );
  pages.push(
    <Page key="journey-l" side="left" number={3}>
      <JourneyPage side="left" />
    </Page>,
  );
  pages.push(
    <Page key="journey-r" side="right" number={4}>
      <JourneyPage side="right" />
    </Page>,
  );
  pages.push(
    <Page key="skills-l" side="left" number={5}>
      <SkillsLeftPage />
    </Page>,
  );
  pages.push(
    <Page key="skills-r" side="right" number={6}>
      <SkillsRightPage />
    </Page>,
  );

  // Memories: max 3 per page, padded to whole spreads.
  const chunks: Achievement[][] = chunk(achievements, MEMORIES_PER_PAGE);
  while (chunks.length < 2 || chunks.length % 2 !== 0) chunks.push([]);
  chunks.forEach((items, n) => {
    const i = pages.length;
    pages.push(
      <Page key={`mem-${n}`} side={sideOf(i)} number={i}>
        <MemoriesPage items={items} heading={n === 0 ? "Memories" : undefined} />
      </Page>,
    );
  });

  pages.push(<Page key="endpaper" side={sideOf(pages.length)} />);
  pages.push(
    <Page key="back" side={sideOf(pages.length)} density="hard">
      <BackPage />
    </Page>,
  );
  return pages;
}

const PAGES = buildPages();
const PAGE_COUNT = PAGES.length;
/** Endpaper + back page come after the last memories page. */
const MEMORIES_END = PAGE_COUNT - 2;

function spreadAt(index: number): SpreadHash | null {
  if (index >= SPREAD_START.memories && index < MEMORIES_END) return "memories";
  if (index >= SPREAD_START.skills) return index < SPREAD_START.memories ? "skills" : null;
  if (index >= SPREAD_START.journey) return "journey";
  if (index >= SPREAD_START.about) return "about";
  return null;
}

function indexFromHash(): number {
  const h = window.location.hash.slice(1);
  return isSpreadHash(h) ? SPREAD_START[h] : SPREAD_START.about;
}

const ARROW_CLASS =
  "absolute top-1/2 z-20 grid h-20 w-8 -translate-y-1/2 place-items-center text-paper-cream/60 transition hover:text-lamp-amber sm:w-12";

function Chevron({ dir }: { dir: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 20 60"
      className="h-14 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      aria-hidden="true"
    >
      <path d={dir === "left" ? "M17 2L3 30l14 28" : "M3 2l14 28L3 58"} />
    </svg>
  );
}

/**
 * The open diary: react-pageflip book with arrows, bookmark tabs, keyboard
 * and swipe navigation, URL-hash sync and page-edge thickness.
 */
export default function Diary() {
  const reducedMotion = useReducedMotion();
  const bookRef = useRef<BookHandle | null>(null);
  const rootRef = useRef<HTMLElement>(null);
  const [startIndex] = useState(indexFromHash);
  const [current, setCurrent] = useState(startIndex);

  const api = () => bookRef.current?.pageFlip();

  useEffect(() => {
    rootRef.current?.focus({ preventScroll: true });
  }, []);

  // StPageFlip binds handlers once at init, so this must not depend on state.
  const onFlip = useCallback((e: { data: number }) => {
    if (e.data === 0) {
      // About is the first page: nothing sits behind it, so a back-flip onto the cover is undone.
      window.setTimeout(() => bookRef.current?.pageFlip()?.flip(SPREAD_START.about), 0);
      return;
    }
    setCurrent(e.data);
    const hash = spreadAt(e.data);
    const url = hash ? `#${hash}` : window.location.pathname;
    if (window.location.hash !== (hash ? `#${hash}` : "")) history.replaceState(null, "", url);
  }, []);

  const goTo = useCallback(
    (hash: SpreadHash) => {
      const book = bookRef.current?.pageFlip();
      if (!book) return;
      const target = SPREAD_START[hash];
      if (reducedMotion) book.turnToPage(target);
      else book.flip(target);
      if (reducedMotion) onFlip({ data: target });
    },
    [onFlip, reducedMotion],
  );

  // Nav links / back-forward change the hash: flip to that spread.
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.slice(1);
      if (isSpreadHash(h)) goTo(h);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, [goTo]);

  // Arrow keys turn pages (ignored while typing or using a slider).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null;
      if (t && ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) return;
      if (e.key === "ArrowRight") bookRef.current?.pageFlip()?.flipNext();
      const book = bookRef.current?.pageFlip();
      // No going back from the About spread (it is the first page).
      if (e.key === "ArrowLeft" && book && spreadAt(book.getCurrentPageIndex()) !== "about")
        book.flipPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const active = spreadAt(current);
  const caption =
    SPREADS.find((s) => s.hash === active)?.caption ?? (current === 0 ? "THE COVER" : "THE END");
  const readFraction = current / (PAGE_COUNT - 1);
  const edge = (f: number) => `${Math.max(1, Math.round(f * BOOK.maxEdgePx))}px`;

  return (
    <section
      ref={rootRef}
      tabIndex={-1}
      aria-label="My diary. Use the arrow keys or the arrow buttons to turn pages."
      className="flex w-full flex-col items-center outline-none"
    >
      <div
        className="relative mx-auto"
        style={{ width: "var(--book-w)", fontSize: "calc(var(--page-w) / 26)" }}
      >
        {/* Page-edge thickness: grows on the left as pages are read */}
        <span
          aria-hidden="true"
          className="absolute inset-y-[1%] left-0 z-0 -translate-x-full rounded-l-sm bg-[repeating-linear-gradient(90deg,#e8dcc4_0_1px,#cdbd9f_1px_2px)]"
          style={{ width: edge(readFraction) }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-y-[1%] right-0 z-0 translate-x-full rounded-r-sm bg-[repeating-linear-gradient(90deg,#e8dcc4_0_1px,#cdbd9f_1px_2px)]"
          style={{ width: edge(1 - readFraction) }}
        />

        <HTMLFlipBook
          ref={bookRef}
          className="relative z-10"
          style={{}}
          size="stretch"
          width={FLIP.pageWidth}
          height={FLIP.pageHeight}
          minWidth={FLIP.minWidth}
          maxWidth={FLIP.maxWidth}
          minHeight={FLIP.minHeight}
          maxHeight={FLIP.maxHeight}
          startPage={startIndex}
          showCover
          usePortrait
          drawShadow={!reducedMotion}
          flippingTime={reducedMotion ? 1 : FLIP.timeMs}
          maxShadowOpacity={FLIP.shadowOpacity}
          startZIndex={0}
          autoSize
          mobileScrollSupport
          clickEventForward
          useMouseEvents
          swipeDistance={FLIP.swipeDistancePx}
          showPageCorners={!reducedMotion}
          disableFlipByClick={false}
          onFlip={onFlip}
        >
          {PAGES}
        </HTMLFlipBook>

        <BookmarkTabs active={active} onSelect={goTo} />

        {active !== "about" && (
          <button
            type="button"
            aria-label="Previous page"
            onClick={() => api()?.flipPrev()}
            className={`${ARROW_CLASS} -left-9 sm:-left-16`}
          >
            <Chevron dir="left" />
          </button>
        )}
        <button
          type="button"
          aria-label="Next page"
          onClick={() => api()?.flipNext()}
          className={`${ARROW_CLASS} -right-9 sm:-right-24`}
        >
          <Chevron dir="right" />
        </button>
      </div>

      <div className="mt-6 flex flex-col items-center gap-3">
        <p
          className="flex flex-col items-center font-ui text-xs tracking-[0.4em] text-paper-cream/70"
          aria-live="polite"
        >
          <svg
            viewBox="0 0 40 12"
            className="mb-1 h-3 w-10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <path d="M2 2l18 8 18-8" />
          </svg>
          {caption}
          <span className="sr-only">
            , page {current} of {PAGE_COUNT - 1}
          </span>
        </p>
      </div>
    </section>
  );
}
