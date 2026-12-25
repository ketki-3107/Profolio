"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type MouseEvent } from "react";
import { profile } from "@/data/content";
import { NAV_LINKS } from "@/lib/constants";
import SocialIcons from "./SocialIcons";

const linkBase =
  "font-ui text-[15px] font-medium uppercase tracking-[0.18em] transition hover:text-lamp-amber";

/**
 * Thin, letter-spaced top bar. "work" / "about" point at diary spreads
 * (/#journey, /#about). When already on the home page we set location.hash
 * directly so the diary's `hashchange` listener flips to the spread.
 */
export default function NavBar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const onNav = (href: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (pathname === "/" && href.startsWith("/#")) {
      e.preventDefault();
      window.location.hash = href.slice(1);
    }
  };

  const isActive = (href: string) =>
    href.startsWith("/#") ? false : pathname === href || pathname.startsWith(`${href}/`);

  const links = NAV_LINKS.map((l) => (
    <li key={l.href}>
      <Link
        href={l.href}
        onClick={onNav(l.href)}
        aria-current={isActive(l.href) ? "page" : undefined}
        className={`${linkBase} ${isActive(l.href) ? "text-paper-cream" : "text-paper-cream/60"}`}
      >
        {l.label}
      </Link>
    </li>
  ));

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-night-navy/90 to-transparent">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 sm:px-10"
      >
        <Link
          href="/"
          onClick={() => setMenuOpen(false)}
          className="font-ui text-lg font-light tracking-[0.2em] text-paper-cream/90 hover:text-lamp-amber"
        >
          {profile.name}
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">{links}</ul>

        <div className="flex items-center gap-2">
          <SocialIcons className="hidden gap-3 text-paper-cream sm:flex" />
          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 rounded-full border border-lamp-amber/50 px-4 py-1.5 font-ui text-xs uppercase tracking-[0.2em] text-lamp-amber transition hover:bg-lamp-amber hover:text-night-navy"
          >
            Resume
          </a>
          <button
            type="button"
            className="ml-1 grid size-9 place-items-center text-paper-cream/80 lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label="Menu"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg
              viewBox="0 0 24 24"
              className="size-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-white/10 bg-night-navy/95 px-6 pb-6 lg:hidden"
        >
          <ul className="flex flex-col gap-4 pt-4">{links}</ul>
          <SocialIcons className="mt-4 gap-3 text-paper-cream" />
        </div>
      )}
    </header>
  );
}
