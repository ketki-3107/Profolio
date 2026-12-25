import { projects } from "@/data/content";
import { makeToken, siteUrl } from "@/lib/access";
import { sendEmail } from "@/lib/email";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LINKEDIN = /^https?:\/\/(www\.)?linkedin\.com\/\S+$/i;

function clean(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

/** Someone asked to see a gated project video. Emails the owner the details and an approve link. */
export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) return Response.json({ error: "Invalid request." }, { status: 400 });

  const slug = clean(body.project, 100);
  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 200);
  const linkedin = clean(body.linkedin, 300);

  const project = projects.find((p) => p.slug === slug && p.gated);
  if (!project) return Response.json({ error: "Unknown project." }, { status: 404 });
  if (!name || !company) return Response.json({ error: "Name and company are required." }, { status: 400 });
  if (!EMAIL.test(email)) return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  if (!LINKEDIN.test(linkedin)) {
    return Response.json({ error: "Enter a valid LinkedIn profile link." }, { status: 400 });
  }

  const owner = process.env.OWNER_EMAIL;
  if (!owner) return Response.json({ error: "Requests are not configured yet." }, { status: 500 });

  const token = makeToken({ p: slug, n: name, c: company, e: email, l: linkedin, t: Date.now() }, "request");
  const approveUrl = `${siteUrl()}/api/access/approve?r=${encodeURIComponent(token)}`;

  try {
    await sendEmail({
      to: owner,
      replyTo: email,
      subject: `Video access request: ${project.title}`,
      text: [
        `${name} (${company}) asked to see the video for "${project.title}".`,
        "",
        `Name: ${name}`,
        `Company: ${company}`,
        `Email: ${email}`,
        `LinkedIn: ${linkedin}`,
        "",
        `To approve and send them the video link, click this:`,
        approveUrl,
        "",
        "Ignore this email if you do not want to share the video with them.",
      ].join("\n"),
    });
  } catch (err) {
    // The visitor sees a generic message; the real reason goes to the server log.
    console.error("Access request email failed:", err);
    return Response.json({ error: "Could not send the request. Please try again later." }, { status: 502 });
  }

  return Response.json({ ok: true });
}
