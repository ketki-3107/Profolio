import Image from "next/image";
import { profile } from "@/data/content";
import SocialIcons from "./SocialIcons";

/**
 * Detailed About section below the diary on the home page: photo on the left,
 * a small letter-spaced label and the paragraphs on the right. The nav's
 * "about" link scrolls here.
 */
export default function AboutDetail() {
  return (
    <section
      id="about-me"
      aria-labelledby="about-me-title"
      className="relative z-10 mx-auto grid max-w-6xl scroll-mt-24 gap-12 px-5 pb-32 pt-16 sm:px-10 md:grid-cols-[1fr_1.1fr] md:items-start"
    >
      <figure className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl shadow-2xl shadow-black/60">
        <Image
          src={profile.portraitPhoto}
          alt={`Photo of ${profile.name}`}
          fill
          sizes="(max-width: 768px) 90vw, 480px"
          className="object-cover"
        />
      </figure>

      <div className="md:pt-6">
        <h2
          id="about-me-title"
          className="font-ui text-xs font-medium uppercase tracking-[0.4em] text-paper-cream/70"
        >
          About me
        </h2>
        <div className="mt-8 space-y-6 font-ui text-[17px] font-light leading-[1.9] text-paper-cream/85">
          {profile.aboutParagraphs.map((text, i) => (
            <p key={i}>{text}</p>
          ))}
        </div>
        <SocialIcons className="mt-8 gap-2 text-paper-cream" />
      </div>
    </section>
  );
}
