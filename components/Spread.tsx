import type { ReactNode } from "react";

interface SpreadProps {
  id: string;
  label: string;
  left: ReactNode;
  right: ReactNode;
}

/**
 * Non-flip layout of a left/right page pair, used for the reduced-motion
 * and outside-the-diary fallbacks. The flip book composes <Page> directly.
 */
export default function Spread({ id, label, left, right }: SpreadProps) {
  return (
    <section id={id} aria-label={label} className="grid gap-px md:grid-cols-2">
      <div className="paper min-h-[28rem] p-8">{left}</div>
      <div className="paper min-h-[28rem] p-8">{right}</div>
    </section>
  );
}
