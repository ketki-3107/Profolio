import { projects } from "@/data/content";
import { makeGrant, readToken, siteUrl } from "@/lib/access";
import { sendEmail } from "@/lib/email";

type RequestPayload = { p: string; n: string; c: string; e: string; l: string; t: number };

const HEADERS = { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store" };

function esc(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function page(title: string, body: string): Response {
  return new Response(
    `<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex"><title>${esc(title)}</title>
<style>body{font-family:system-ui,sans-serif;background:#0b0f1a;color:#f2ead8;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6}</style></head>
<body>${body}</body></html>`,
    { headers: HEADERS },
  );
}

/**
 * One click from the owner's email: approves the request and emails the viewer
 * their personal link to the video. The link is signed, so it cannot be changed.
 */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("r") ?? undefined;
  const req = readToken<RequestPayload>(token, "request");
  if (!req) return page("Invalid link", "<h1>This approve link is invalid or has been changed.</h1>");

  const project = projects.find((p) => p.slug === req.p && p.gated);
  if (!project) return page("Not found", "<h1>This project is no longer available.</h1>");

  // The viewer gets a personal link to the site. The video (Drive or a local file) only shows there, after approval.
  const grant = makeGrant(project.slug, req.e);
  const link = `${siteUrl()}/projects/${project.slug}?access=${encodeURIComponent(grant)}`;

  try {
    await sendEmail({
      to: req.e,
      subject: `Your access to the ${project.title} video`,
      text: [
        `Hi ${req.n},`,
        "",
        `Thanks for your interest in "${project.title}". Here is your link to the video:`,
        link,
        "",
        "The link is personal to you. Please do not share it.",
      ].join("\n"),
    });
  } catch (err) {
    console.error("Grant email failed:", err);
    return page("Not sent", "<h1>The link could not be emailed. Check the email settings and try again.</h1>");
  }

  return page(
    "Access sent",
    `<h1>Access sent</h1><p>${esc(req.n)} will receive their link at ${esc(req.e)}.</p>`,
  );
}
