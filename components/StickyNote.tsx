interface StickyNoteProps {
  title: string;
  date: string;
  rotate?: number;
  className?: string;
}

/** Square sticky note with a folded corner, for "note"-type memories. */
export default function StickyNote({ title, date, rotate = -3, className }: StickyNoteProps) {
  return (
    <div
      className={`relative inline-block bg-[#f7e58c] px-[0.9em] py-[0.7em] text-deep-leather shadow-md shadow-black/25 ${className ?? ""}`}
      style={{
        transform: `rotate(${rotate}deg)`,
        clipPath: "polygon(0 0, 100% 0, 100% 78%, 86% 100%, 0 100%)",
      }}
    >
      <p className="font-hand text-[1.5em] leading-tight">{title}</p>
      <p className="font-ui text-[0.7em] uppercase tracking-[0.2em] opacity-70">{date}</p>
    </div>
  );
}
