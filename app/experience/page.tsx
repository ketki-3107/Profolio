import type { Metadata } from "next";
import { experience, type ExperienceItem } from "@/data/content";
import BackToDiary from "@/components/outside/BackToDiary";

export const metadata: Metadata = { title: "Experience" };

/** Role heading: title and company on the left, dates and place on the right. */
function RoleHeader({ item }: { item: ExperienceItem }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <h2 className="font-ui text-xl font-light text-paper-cream">
        {item.role} <span className="text-paper-cream/50">&middot;</span> {item.company}
      </h2>
      <p className="shrink-0 font-ui text-sm font-light text-paper-cream/60">
        {item.start} &ndash; {item.end} &middot; {item.location}
      </p>
    </div>
  );
}

/** Bullets set as plain text, with the tech line under them. */
function Bullets({ details, tech }: { details: string[]; tech: string[] }) {
  return (
    <>
      <ul className="mt-4 list-disc space-y-2 pl-5 font-ui text-[15px] font-light leading-relaxed text-paper-cream/80">
        {details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>
      {tech.length > 0 && (
        <p className="mt-3 font-ui text-sm font-light text-paper-cream/60">
          <span className="text-paper-cream/80">Tech:</span> {tech.join(", ")}
        </p>
      )}
    </>
  );
}

/** Experience: a plain list, roles in order, no cards. */
export default function ExperiencePage() {
  return (
    <main className="mx-auto max-w-4xl px-5 pb-28 pt-28 sm:px-10">
      <BackToDiary spread="journey" />

      <h1 className="mt-8 border-b border-white/15 pb-4 font-ui text-sm uppercase tracking-[0.4em] text-paper-cream/70">
        Experience
      </h1>

      <div className="mt-2 divide-y divide-white/10">
        {experience.map((item) => (
          <section key={`${item.company}-${item.start}`} className="py-10">
            <RoleHeader item={item} />
            {item.projects ? (
              <div className="mt-6 space-y-8">
                {item.projects.map((p) => (
                  <div key={p.name}>
                    <h3 className="font-ui text-base font-normal text-paper-cream">{p.name}</h3>
                    <Bullets details={p.details} tech={p.tech} />
                  </div>
                ))}
              </div>
            ) : (
              <Bullets details={item.details} tech={item.tech} />
            )}
          </section>
        ))}
      </div>
    </main>
  );
}
