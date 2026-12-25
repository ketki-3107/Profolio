interface ProjectVideoProps {
  src: string;
  title: string;
}

/** Matches the video id in common YouTube link forms. */
const YOUTUBE_ID = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([\w-]{6,})/;

/**
 * Project demo video. YouTube links use the privacy-enhanced embed; .mp4/.webm
 * files use the native player. Anything else falls back to a plain link.
 */
export default function ProjectVideo({ src, title }: ProjectVideoProps) {
  const drive = src.match(/drive\.google\.com\/file\/d\/([\w-]+)/);
  if (drive) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/60">
        <iframe
          title={`${title} video`}
          src={`https://drive.google.com/file/d/${drive[1]}/preview`}
          className="h-full w-full"
          allow="autoplay; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }
  const yt = src.match(YOUTUBE_ID);
  if (yt) {
    return (
      <div className="aspect-video overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/60">
        <iframe
          title={`${title} video`}
          src={`https://www.youtube-nocookie.com/embed/${yt[1]}`}
          className="h-full w-full"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }
  if (/\.(mp4|webm)$/i.test(src) || src.startsWith("/api/access/video?")) {
    return (
      <video
        controls
        preload="metadata"
        aria-label={`${title} video`}
        className="aspect-video w-full rounded-xl border border-white/10 bg-black shadow-2xl shadow-black/60"
      >
        <source src={src} />
      </video>
    );
  }
  return (
    <a
      href={src}
      target="_blank"
      rel="noopener noreferrer"
      className="font-ui text-sm uppercase tracking-[0.2em] text-lamp-amber hover:underline"
    >
      Watch the video &rarr;
    </a>
  );
}
