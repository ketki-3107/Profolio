import Image from "next/image";

interface PolaroidProps {
  src: string;
  alt: string;
  caption?: string;
  /** Slight tilt in degrees for a hand-placed look. */
  rotate?: number;
  className?: string;
}

/** Taped polaroid photo with a handwritten caption. */
export default function Polaroid({ src, alt, caption, rotate = -2, className }: PolaroidProps) {
  return (
    <figure
      className={`relative inline-block bg-white p-2 pb-8 shadow-lg shadow-black/40 ${className ?? ""}`}
      style={{ transform: `rotate(${rotate}deg)` }}
    >
      <span
        aria-hidden="true"
        className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 -rotate-3 bg-lamp-amber/50"
      />
      <Image src={src} alt={alt} width={400} height={300} className="h-auto w-full" />
      {caption && (
        <figcaption className="ink absolute inset-x-2 bottom-1 text-center text-lg">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
