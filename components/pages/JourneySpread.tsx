import Link from "next/link";
import { experience, type DoodleName } from "@/data/content";
import Doodle from "../Doodle";

/** One diary entry: date, heading, a line or two, a handwritten note. */
interface Entry {
  key: string;
  date: string;
  heading: string;
  sub?: string;
  body: string;
  note?: string;
  doodle: DoodleName;
}

function JourneyEntry({ e }: { e: Entry }) {
  return (
    <article className="relative pl-[3.2em]">
      <Doodle
        name={e.doodle}
        className="absolute left-0 top-[0.2em] size-[2.2em] text-ink-blue/80"
      />
      <p className="font-ui text-[0.62em] uppercase tracking-[0.25em] text-[#2a2520]/60">
        {e.date}
      </p>
      <h3 className="ink text-[1.45em] leading-tight">
        {e.heading}
        {e.sub && <span className="text-ink-faded"> @ {e.sub}</span>}
      </h3>
      <p className="mt-[0.2em] text-[0.92em] leading-snug text-[#2a2520]">{e.body}</p>
      {e.note && <p className="ink mt-[0.3em] text-[1.1em] leading-snug">&ldquo;{e.note}&rdquo;</p>}
    </article>
  );
}

/** Oldest first, the way a diary reads. */
const ENTRIES: Entry[] = [
  ...[...experience].reverse().map((item) => ({
    key: `${item.company}-${item.start}`,
    date: `${item.start} \u2013 ${item.end}`,
    heading: item.role,
    sub: item.company,
    body: item.summary,
    note: item.diaryNote,
    doodle: item.doodle,
  })),
];

/**
 * Journey pages in diary format. Entries are split across the two pages in
 * order; the right page ends with the link to the full story.
 */
export function JourneyPage({ side }: { side: "left" | "right" }) {
  const split = Math.ceil(ENTRIES.length / 2);
  const visible = side === "left" ? ENTRIES.slice(0, split) : ENTRIES.slice(split);
  return (
    <div className="flex h-full flex-col gap-[1.2em]">
      {side === "left" && <h2 className="ink text-[2em] leading-none">The Journey</h2>}
      {visible.map((e) => (
        <JourneyEntry key={e.key} e={e} />
      ))}
      {side === "right" && (
        <Link
          href="/experience"
          className="ink mt-auto self-end text-[1.3em] underline decoration-ink-faded/60 underline-offset-4 hover:text-ink-faded focus-visible:rounded-sm"
        >
          read the full story &rarr;
        </Link>
      )}
    </div>
  );
}
