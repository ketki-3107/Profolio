import Link from "next/link";

/** Shown on every outside page: returns to the diary (opened at a spread when given). */
export default function BackToDiary({ spread }: { spread?: string }) {
  return (
    <Link
      href={spread ? `/#${spread}` : "/"}
      className="inline-flex items-center gap-2 font-hand text-2xl text-lamp-amber/80 transition hover:text-lamp-amber"
    >
      <span aria-hidden="true">&larr;</span> back to the diary
    </Link>
  );
}
