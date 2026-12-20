/**
 * Sends one plain-text email through Resend's HTTP API.
 * Needs RESEND_API_KEY and ACCESS_FROM_EMAIL (a sender on a domain verified in Resend).
 */
export async function sendEmail(opts: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<void> {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.ACCESS_FROM_EMAIL;
  if (!key || !from) throw new Error("Email is not configured");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [opts.to],
      subject: opts.subject,
      text: opts.text,
      ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Email send failed with status ${res.status}`);
}
