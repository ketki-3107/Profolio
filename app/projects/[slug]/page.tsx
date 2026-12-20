import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/content";
import ProjectVideo from "@/components/ProjectVideo";
import VideoAccessRequest from "@/components/VideoAccessRequest";
import { hasGrant } from "@/lib/access";

type Params = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ access?: string }>;
};

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return project ? { title: project.title, description: project.summary } : {};
}

/** One labelled section: small caps label on the left, text on the right. One line of text per paragraph. */
function Section({ label, text }: { label: string; text: string }) {
  const paragraphs = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
  return (
    <div className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[1fr_2fr] md:gap-10">
      <h2 className="font-ui text-xs uppercase tracking-[0.3em] text-paper-cream/50">{label}</h2>
      <div className="space-y-4">
        {paragraphs.map((p) => (
          <p key={p} className="font-ui text-lg font-light leading-[1.9] text-paper-cream/85">
            {p}
          </p>
        ))}
      </div>
    </div>
  );
}

/** Project detail: title, year and type, the cover, then the labelled sections. */
export default async function ProjectDetailPage({ params, searchParams }: Params) {
  const { slug } = await params;
  const { access } = await searchParams;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  // Gated videos: the video URL is only read here on the server, and only with a valid grant.
  const unlocked = !project.gated || hasGrant(access, project.slug);

  // A bare file name on a gated project is a file in private/videos, streamed with the grant.
  const videoSrc =
    project.video && project.gated && !/^(https?:|\/)/.test(project.video)
      ? `/api/access/video?p=${project.slug}&access=${encodeURIComponent(access ?? "")}`
      : (project.video ?? "");

  return (
    <main className="mx-auto max-w-5xl px-5 pb-28 pt-28 sm:px-10">
      <Link
        href="/projects"
        className="font-hand text-2xl text-lamp-amber/80 transition hover:text-lamp-amber"
      >
        <span aria-hidden="true">&larr;</span> all projects
      </Link>

      <h1 className="mt-8 font-body text-5xl leading-tight text-paper-cream sm:text-6xl">
        {project.title}
      </h1>

      <dl className="mt-8 flex gap-12 font-ui">
        <div>
          <dt className="text-xs uppercase tracking-[0.3em] text-paper-cream/50">Year</dt>
          <dd className="mt-1 text-lg text-paper-cream">{project.year}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.3em] text-paper-cream/50">Type</dt>
          <dd className="mt-1 text-lg text-paper-cream">{project.type}</dd>
        </div>
      </dl>

      {project.heroVideo && project.video && unlocked ? (
        <div className="mt-12">
          <ProjectVideo src={videoSrc} title={project.title} />
        </div>
      ) : (
        <div className="mt-12 overflow-hidden rounded-xl border border-white/10 shadow-2xl shadow-black/60">
          <Image
            src={project.cover}
            alt={`${project.title} cover`}
            width={1280}
            height={800}
            priority
            className="block h-auto w-full"
          />
        </div>
      )}

      {project.gated && !unlocked && (
        <div className="mt-12">
          <VideoAccessRequest slug={project.slug} title={project.title} />
        </div>
      )}
      {project.video && unlocked && !project.heroVideo && (
        <div className="mt-12">
          <ProjectVideo src={videoSrc} title={project.title} />
        </div>
      )}

      <div className="mt-12">
        <Section label="Overview" text={project.overview} />
        <Section label="The problem" text={project.problem} />
        <Section label="What I built" text={project.built} />
        {project.impact && <Section label="Impact" text={project.impact} />}
        <div className="grid gap-4 border-t border-white/10 py-10 md:grid-cols-[1fr_2fr] md:gap-10">
          <h2 className="font-ui text-xs uppercase tracking-[0.3em] text-paper-cream/50">
            Built with
          </h2>
          <ul className="flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <li
                key={t}
                className="rounded-full border border-ink-faded/50 px-3 py-1 font-ui text-xs text-paper-cream/80"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>
        {(project.liveUrl || project.repoUrl) && (
          <div className="flex flex-wrap gap-4 border-t border-white/10 pt-10 font-ui text-sm uppercase tracking-[0.2em]">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lamp-amber hover:underline"
              >
                Live site &rarr;
              </a>
            )}
            {project.repoUrl && (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-lamp-amber hover:underline"
              >
                Source code &rarr;
              </a>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
