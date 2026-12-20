import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/content";
import OutsidePage from "@/components/outside/OutsidePage";

export const metadata: Metadata = { title: "Projects" };

/** Project cards: cover image, title, then year and type. Each opens its detail page. */
export default function ProjectsPage() {
  return (
    <OutsidePage title="Projects" note="things I built, one project at a time" backTo="about">
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.slug}>
            <Link href={`/projects/${p.slug}`} className="group block">
              <div className="overflow-hidden rounded-xl border border-white/10 bg-night-navy/60 shadow-2xl shadow-black/50">
                <Image
                  src={p.cover}
                  alt={`${p.title} cover`}
                  width={960}
                  height={600}
                  className="block h-auto w-full transition duration-500 group-hover:scale-[1.02]"
                />
              </div>
              <div className="mt-4 flex items-start justify-between gap-4">
                <h2 className="font-body text-2xl leading-snug text-paper-cream group-hover:text-lamp-amber">
                  {p.title}
                </h2>
                <p className="shrink-0 pt-1 font-ui text-xs tracking-[0.15em] text-paper-cream/50">
                  {p.year} &middot; {p.type}
                </p>
              </div>
              <p className="mt-1 font-ui text-sm font-light text-paper-cream/60">{p.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </OutsidePage>
  );
}
