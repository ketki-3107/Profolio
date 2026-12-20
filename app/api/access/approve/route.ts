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
<style>body{font-family:system-ui,sans-serif;background:#0b0f1a;color:#f2ead8;max-width:36rem;margin:4rem auto;padding:0 1.25rem;line-height:1.6}
button{background:#e8b04b;color:#0b0f1a;border:0;padding:.7rem 1.2rem;border-radius:.4rem;font-size:1rem;cursor:pointer}
dt{opacity:.6;font-size:.85rem;margin-top:.8rem}dd{margin:0}</style></head>
<body>${body}</body></html>`,
    { headers: HEADERS },
  );
}

/** Opens from the owner's email link: shows the request and a confirm button. Does not send anything. */
export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("r") ?? undefined;
  const req = readToken<RequestPayload>(token, "request");
  if (!req) return page("Invalid link", "<h1>This approve link is invalid or has been changed.</h1>");

  const project = projects.find((p) => p.slug === req.p);
  return page(
    "Approve video access",
    `<h1>Approve video access?</h1>
<p>Video: <strong>${esc(project?.title ?? req.p)}</strong></p>
<dl><dt>Name</dt><dd>${esc(req.n)}</dd>
<dt>Company</dt><dd>${esc(req.c)}</dd>
<dt>Email</dt><dd>${esc(req.e)}</dd>
<dt>LinkedIn</dt><dd><a href="${esc(req.l)}" rel="noopener noreferrer" target="_blank">${esc(req.l)}</a></dd></dl>
<form method="POST" style="margin-top:1.5rem">
<input type="hidden" name="r" value="${esc(token ?? "")}">
<button type="submit">Approve and send their link</button></form>`,
  );
}

/** Confirm button: emails the viewer a personal link to the video. */
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const token = form?.get("r");
  const req = readToken<RequestPayload>(typeof token === "string" ? token : undefined, "request");
  if (!req) return page("Invalid link", "<h1>This approve link is invalid or has been changed.</h1>");

  const project = projects.find((p) => p.slug === req.p && p.gated);
  if (!project) return page("Not found", "<h1>This project is no longer available.</h1>");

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
  } catch {
    return page("Not sent", "<h1>The link could not be emailed. Check the email settings and try again.</h1>");
  }

  return page("Access sent", `<h1>Access sent</h1><p>${esc(req.n)} will receive their link at ${esc(req.e)}.</p>`);
}
