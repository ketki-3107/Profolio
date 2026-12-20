import type { DoodleName } from "@/data/content";

/** Simple hand-drawn line icons (24x24 grid). Stroke colour follows `currentColor`. */
const PATHS: Record<DoodleName, string[]> = {
  moon: ["M17 3a8 8 0 1 0 4 14 7 7 0 0 1-4-14z"],
  star: ["M12 3l2.6 5.6 6 .7-4.4 4.2 1.2 6L12 16.6 6.6 19.5l1.2-6L3.4 9.3l6-.7z"],
  laptop: ["M5 6h14v9H5z", "M2.5 18.5h19", "M9 9l-2 2 2 2M15 9l2 2-2 2"],
  coffee: [
    "M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z",
    "M16 10h2a2 2 0 0 1 0 4h-2",
    "M8 3c1 1-1 2 0 3M12 3c1 1-1 2 0 3",
  ],
  rocket: [
    "M12 3c4 2 6 6 5 11l-3 2h-4l-3-2c-1-5 1-9 5-11z",
    "M10 18l-2 3M14 18l2 3",
    "M12 9.5a1.5 1.5 0 1 0 0 .01",
  ],
  book: ["M4 5c3-1 6-1 8 1 2-2 5-2 8-1v13c-3-1-6-1-8 1-2-2-5-2-8-1z", "M12 6v13"],
  code: ["M9 7l-5 5 5 5M15 7l5 5-5 5M13.5 5l-3 14"],
  trophy: ["M8 4h8v5a4 4 0 0 1-8 0z", "M8 6H5c0 3 1 4 3 4M16 6h3c0 3-1 4-3 4", "M12 13v4M8.5 20h7"],
  pen: ["M4 20l1-4L16 5l3 3L8 19z", "M14 7l3 3"],
};

interface DoodleProps {
  name: DoodleName;
  size?: number;
  className?: string;
  /** Provide for meaningful doodles; omit when purely decorative. */
  label?: string;
}

export default function Doodle({ name, size = 32, className, label }: DoodleProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
