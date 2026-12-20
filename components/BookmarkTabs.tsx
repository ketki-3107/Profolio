"use client";

import { SPREADS, type SpreadHash } from "@/lib/constants";

interface BookmarkTabsProps {
  active: SpreadHash | null;
  onSelect: (hash: SpreadHash) => void;
}

/**
 * Ribbon-style tabs hanging off the right edge of the book. Real buttons, so
 * they work with keyboard and screen readers. The active tab is highlighted
 * and marked with aria-current.
 */
export default function BookmarkTabs({ active, onSelect }: BookmarkTabsProps) {
  return (
    <nav
      aria-label="Diary sections"
      className="absolute -right-[1.1rem] top-[14%] z-0 flex flex-col gap-2 sm:-right-[2.4rem]"
    >
      {SPREADS.map((s, i) => {
        const isActive = s.hash === active;
        return (
          <button
            key={s.hash}
            type="button"
            onClick={() => onSelect(s.hash)}
            aria-current={isActive ? "true" : undefined}
            className={`font-hand text-lg leading-none shadow-md shadow-black/40 transition-transform focus-visible:outline-lamp-amber sm:text-xl ${
              isActive
                ? "translate-x-0 bg-[#7a1f2b] text-paper-cream"
                : "translate-x-2 bg-[#5c1a24]/80 text-paper-cream/80 hover:translate-x-0"
            }`}
            style={{
              // Staggered ribbon heights so the tabs read as separate bookmarks.
              paddingBlock: `${0.5 + (i % 2) * 0.25}rem`,
              paddingInline: "0.7rem 0.9rem",
              writingMode: "vertical-rl",
              borderRadius: "0 4px 4px 0",
            }}
          >
            {s.label}
          </button>
        );
      })}
    </nav>
  );
}
