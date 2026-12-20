interface TicketStubProps {
  title: string;
  date: string;
  rotate?: number;
  className?: string;
}

/** Paper ticket stub with perforated edge, used for event-style memories. */
export default function TicketStub({ title, date, rotate = 2, className }: TicketStubProps) {
  return (
    <div
      className={`relative inline-flex items-stretch bg-lamp-amber/80 text-deep-leather shadow-md shadow-black/30 ${className ?? ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <div className="px-4 py-3">
        <p className="font-ui text-[10px] uppercase tracking-[0.25em]">Admit one</p>
        <p className="font-hand text-2xl leading-tight">{title}</p>
      </div>
      <div className="flex items-center border-l-2 border-dashed border-deep-leather/50 px-3">
        <span className="font-ui text-xs [writing-mode:vertical-rl]">{date}</span>
      </div>
    </div>
  );
}
