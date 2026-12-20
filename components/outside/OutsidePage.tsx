import type { ReactNode } from "react";
import BackToDiary from "./BackToDiary";

interface OutsidePageProps {
  title: string;
  /** Handwritten line under the title. */
  note: string;
  backTo?: string;
  children: ReactNode;
}

/** Shared shell for pages outside the diary: same desk, handwritten heading. */
export default function OutsidePage({ title, note, backTo, children }: OutsidePageProps) {
  return (
    <main className="mx-auto min-h-svh max-w-6xl px-5 pb-28 pt-28 sm:px-10">
      <BackToDiary spread={backTo} />
      <h1 className="mt-6 font-hand text-6xl text-paper-cream sm:text-7xl">{title}</h1>
      <p className="mt-2 font-hand-alt text-lg text-lamp-amber/70">{note}</p>
      <div className="mt-12">{children}</div>
    </main>
  );
}
