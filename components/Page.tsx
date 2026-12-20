import { forwardRef, type ReactNode } from "react";

interface PageProps {
  children?: ReactNode;
  /** Page number shown at the bottom; omit for blank/end pages. */
  number?: number;
  /** Which side of the spine the page sits on, for the gutter shadow. */
  side: "left" | "right";
  /** Hard pages are stiff card covers; react-pageflip reads data-density. */
  density?: "hard" | "soft";
  className?: string;
}

/** Shadow that darkens the paper next to the spine. */
const GUTTER = {
  left: "linear-gradient(270deg, rgb(60 40 20 / 0.22) 0%, transparent 9%)",
  right: "linear-gradient(90deg, rgb(60 40 20 / 0.22) 0%, transparent 9%)",
};

/**
 * One diary page. Must forward its ref: react-pageflip measures and animates
 * the underlying DOM node. Sizes are in `em` so the page scales with the book
 * (the book sets font-size from the page width).
 */
const Page = forwardRef<HTMLDivElement, PageProps>(function Page(
  { children, number, side, density = "soft", className },
  ref,
) {
  return (
    <div
      ref={ref}
      data-density={density}
      className={`paper relative h-full w-full overflow-hidden ${className ?? ""}`}
      style={{ backgroundImage: `${GUTTER[side]}, var(--grain-paper)` }}
    >
      <div className={`h-full p-[2em] pb-[2.6em] ${side === "left" ? "pr-[2.2em]" : "pl-[2.2em]"}`}>
        {children}
      </div>
      {number !== undefined && (
        <span
          className={`ink absolute bottom-[0.7em] text-[1.1em] opacity-70 ${side === "left" ? "left-[1.6em]" : "right-[1.6em]"}`}
        >
          {number}
        </span>
      )}
    </div>
  );
});

export default Page;
