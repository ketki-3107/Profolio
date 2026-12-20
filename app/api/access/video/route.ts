import { createReadStream, existsSync, statSync } from "node:fs";
import path from "node:path";
import { Readable } from "node:stream";
import { projects } from "@/data/content";
import { hasGrant } from "@/lib/access";

/** Screen recordings for gated projects live here, outside public/, so they are never served directly. */
const VIDEO_DIR = path.join(process.cwd(), "private", "videos");
const TYPES: Record<string, string> = { ".mp4": "video/mp4", ".webm": "video/webm" };

const NOT_FOUND = () => new Response("Not found", { status: 404 });

/**
 * Streams a gated project's video file to a viewer with a valid grant.
 * Supports Range requests so the browser can seek.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const slug = url.searchParams.get("p") ?? "";
  const access = url.searchParams.get("access") ?? undefined;

  const project = projects.find((p) => p.slug === slug && p.gated);
  if (!project?.video || !hasGrant(access, slug)) return NOT_FOUND();

  // Only a bare file name inside private/videos is allowed.
  const file = path.basename(project.video);
  const type = TYPES[path.extname(file).toLowerCase()];
  const full = path.join(VIDEO_DIR, file);
  if (!type || file !== project.video || !existsSync(full)) return NOT_FOUND();

  const { size } = statSync(full);
  let start = 0;
  let end = size - 1;
  let status = 200;

  const range = request.headers.get("range");
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (!m || (m[1] === "" && m[2] === "")) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    if (m[1] === "") {
      start = Math.max(0, size - Number(m[2]));
    } else {
      start = Number(m[1]);
      if (m[2] !== "") end = Math.min(Number(m[2]), size - 1);
    }
    if (start > end || start >= size) {
      return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${size}` } });
    }
    status = 206;
  }

  const body = Readable.toWeb(createReadStream(full, { start, end })) as ReadableStream;
  return new Response(body, {
    status,
    headers: {
      "Content-Type": type,
      "Content-Length": String(end - start + 1),
      "Accept-Ranges": "bytes",
      ...(status === 206 ? { "Content-Range": `bytes ${start}-${end}/${size}` } : {}),
      "Cache-Control": "private, no-store",
    },
  });
}
