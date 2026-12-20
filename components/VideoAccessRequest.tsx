"use client";

import { useState, type FormEvent } from "react";

/**
 * Shows a button first. Pressing it opens the form asking for the viewer's details,
 * which the owner reviews before sharing the video.
 */
export default function VideoAccessRequest({ slug, title }: { slug: string; title: string }) {
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/access-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          project: slug,
          name: form.get("name"),
          company: form.get("company"),
          email: form.get("email"),
          linkedin: form.get("linkedin"),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error ?? "Something went wrong. Please try again.");
        return;
      }
      setStatus("sent");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-white/10 bg-night-navy/60 p-6 font-ui text-paper-cream/85">
        Thanks. Your request for the {title} video has been sent. If it is approved, you will get
        a link by email.
      </div>
    );
  }

  if (!open) {
    return (
      <div className="rounded-xl border border-white/10 bg-night-navy/60 p-6 font-ui">
        <p className="text-paper-cream/85">
          The {title} video is shared on request.
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-5 rounded-md bg-lamp-amber px-5 py-2 text-night-navy transition hover:opacity-90"
        >
          Request access to see the video
        </button>
      </div>
    );
  }

  const field =
    "mt-1 w-full rounded-md border border-white/15 bg-night-navy/70 px-3 py-2 font-ui text-paper-cream outline-none focus:border-lamp-amber";

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-white/10 bg-night-navy/60 p-6 font-ui">
      <p className="text-paper-cream/85">
        Tell me a little about you and I will review your request.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <label className="text-sm text-paper-cream/70">
          Name
          <input name="name" required maxLength={120} className={field} />
        </label>
        <label className="text-sm text-paper-cream/70">
          Company
          <input name="company" required maxLength={160} className={field} />
        </label>
        <label className="text-sm text-paper-cream/70">
          Email
          <input name="email" type="email" required maxLength={200} className={field} />
        </label>
        <label className="text-sm text-paper-cream/70">
          LinkedIn profile link
          <input
            name="linkedin"
            type="url"
            required
            maxLength={300}
            placeholder="https://www.linkedin.com/in/..."
            className={field}
          />
        </label>
      </div>
      {status === "error" && <p className="mt-4 text-sm text-red-300">{message}</p>}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 rounded-md bg-lamp-amber px-5 py-2 text-night-navy transition hover:opacity-90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send request"}
      </button>
    </form>
  );
}
