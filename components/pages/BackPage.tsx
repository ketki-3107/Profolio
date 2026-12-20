import { notes, profile } from "@/data/content";
import SocialIcons from "../SocialIcons";

/** Closing page: thanks, contact links, and the resume button. */
export default function BackPage() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <h2 className="ink text-[2.4em] leading-none">Thanks for reading</h2>
      <p className="ink mt-[0.6em] max-w-[22em] text-[1.25em] leading-snug">{notes.thanks}</p>
      <SocialIcons
        className="mt-[1.2em] justify-center gap-[0.4em] text-[#2a2520]"
        iconClassName="size-[1.5em]"
      />
      <a
        href={profile.resumeUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-[1.2em] rounded-full border-2 border-ink-blue px-[1.2em] py-[0.4em] font-ui text-[0.7em] uppercase tracking-[0.25em] text-ink-blue transition hover:bg-ink-blue hover:text-paper-cream focus-visible:rounded-full"
      >
        Resume
      </a>
    </div>
  );
}
