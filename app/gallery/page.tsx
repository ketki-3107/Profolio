import type { Metadata } from "next";
import Link from "next/link";
import { gallery } from "@/data/content";
import Polaroid from "@/components/Polaroid";
import OutsidePage from "@/components/outside/OutsidePage";

export const metadata: Metadata = { title: "Gallery" };

const TILTS = [-3, 2, -1.5, 2.5, -2, 1];

/** Photos and documents taped to the desk as polaroids. Items with an href open when clicked. */
export default function GalleryPage() {
  return (
    <OutsidePage title="Gallery" note="little proofs that the nights were real" backTo="memories">
      <ul className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
        {gallery.map((g, i) => {
          const photo = (
            <Polaroid src={g.src} alt={g.caption} caption={g.caption} rotate={TILTS[i % TILTS.length]} />
          );
          return (
            <li key={`${g.caption}-${i}`} className="flex flex-col items-center">
              {g.href ? (
                <Link
                  href={g.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block transition hover:-translate-y-1"
                >
                  {photo}
                </Link>
              ) : (
                photo
              )}
              <p className="mt-3 font-ui text-xs tracking-[0.25em] text-paper-cream/50">{g.date}</p>
            </li>
          );
        })}
      </ul>
    </OutsidePage>
  );
}
