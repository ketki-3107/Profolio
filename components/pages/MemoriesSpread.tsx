import type { Achievement } from "@/data/content";
import Polaroid from "../Polaroid";
import StickyNote from "../StickyNote";
import TicketStub from "../TicketStub";

/** Tilts alternate so a page of memories looks hand-placed, not gridded. */
const TILTS = [-2.5, 1.8, -1];

/** Renders one achievement as the memory object its memoryType asks for. */
function MemoryItem({ item, tilt }: { item: Achievement; tilt: number }) {
  return (
    <figure className="flex flex-col items-center text-center">
      {item.memoryType === "polaroid" && (
        <div className="w-[68%]">
          <Polaroid src={item.memoryImage} alt={`${item.title} memory photo`} rotate={tilt} />
        </div>
      )}
      {item.memoryType === "ticket" && (
        <TicketStub title={item.title} date={item.date} rotate={tilt} />
      )}
      {item.memoryType === "note" && (
        <StickyNote title={item.title} date={item.date} rotate={tilt} />
      )}
      <figcaption className="mt-[0.6em] max-w-[85%]">
        {item.memoryType === "polaroid" && (
          <span className="block font-ui text-[0.6em] uppercase tracking-[0.2em] text-[#2a2520]/60">
            {item.title} &middot; {item.date}
          </span>
        )}
        <span className="ink mt-[0.2em] block text-[1.2em] leading-snug">{item.memoryNote}</span>
      </figcaption>
    </figure>
  );
}

/**
 * One page of up to MEMORIES_PER_PAGE achievements. `items` is pre-chunked by
 * the Diary builder. An empty page shows a quiet "more to come" note.
 */
export function MemoriesPage({ items, heading }: { items: Achievement[]; heading?: string }) {
  if (items.length === 0) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="ink text-center text-[1.4em] leading-snug">
          more memories are still being written&hellip;
        </p>
      </div>
    );
  }
  return (
    <div className="flex h-full flex-col">
      {heading && <h2 className="ink text-[2em] leading-none">{heading}</h2>}
      <div className="mt-[0.6em] flex flex-1 flex-col justify-around gap-[0.8em]">
        {items.map((item, i) => (
          <MemoryItem key={item.title} item={item} tilt={TILTS[i % TILTS.length]} />
        ))}
      </div>
    </div>
  );
}
