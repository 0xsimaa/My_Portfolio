"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/content/data/site";

/**
 * Contact form backed by Web3Forms — a submit-only endpoint, so the access key
 * is public by design and no server route or secret is needed.
 *
 * Set NEXT_PUBLIC_WEB3FORMS_KEY (see .env.example) locally and in the Vercel
 * project's Environment Variables. Without it the form degrades to a mailto
 * card rather than failing at submit.
 *
 * NEXT_PUBLIC_* is inlined at build time, so adding the key in Vercel needs a
 * redeploy to take effect.
 */
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

type Status = "idle" | "sending" | "sent" | "error";

const fieldClass =
  "w-full rounded-lg border border-border bg-muted/50 px-3 py-2.5 font-mono text-sm text-foreground placeholder:text-muted-foreground/70 transition-colors focus:border-accent focus:outline-none focus:ring-2 focus:ring-ring/40";

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!ACCESS_KEY) return;

    setStatus("sending");
    setError(null);

    // Hold the element: `event.currentTarget` is null once the handler yields
    // at the first await, so it cannot be used to reset the form afterwards.
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);
    formData.append("subject", `Portfolio contact — ${formData.get("name")}`);
    formData.append("from_name", "0xsimaa portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (result.success) {
        setStatus("sent");
        form.reset();
      } else {
        setStatus("error");
        setError(result.message ?? "The message could not be sent.");
      }
    } catch {
      setStatus("error");
      setError("Network error — check your connection and try again.");
    }
  };

  if (!ACCESS_KEY) {
    // A deployed visitor must never be shown setup instructions, so the dev
    // hint is gated on NODE_ENV; in production this degrades to a plain,
    // useful "mail me" card.
    return (
      <div className="rounded-xl border border-border bg-muted/30 p-5">
        <p className="font-mono text-sm text-foreground">
          <span className="text-accent">$</span> mail {site.email}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          The quickest way to reach me is straight to my inbox — say what you
          are working on and I will get back to you.
        </p>
        <a
          href={`mailto:${site.email}`}
          className="mt-4 inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-[0_0_22px_-4px_rgb(var(--accent)/0.65)] active:scale-95"
        >
          Email me →
        </a>

        {process.env.NODE_ENV === "development" && (
          <p className="mt-5 border-t border-border pt-4 font-mono text-xs leading-relaxed text-muted-foreground">
            dev note: set{" "}
            <code className="text-accent">NEXT_PUBLIC_WEB3FORMS_KEY</code> (in{" "}
            <code className="text-accent">.env.local</code>, and in the Vercel
            project&apos;s Environment Variables) to switch the live form on.
          </p>
        )}
      </div>
    );
  }

  if (status === "sent") {
    return (
      <div className="rounded-xl border border-accent/40 bg-accent/10 p-5 font-mono text-sm">
        <p className="text-accent">
          <span className="text-muted-foreground">~$</span> message sent
        </p>
        <p className="mt-2 text-muted-foreground">
          Thanks for reaching out — I&apos;ll reply to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-4 text-xs text-muted-foreground underline underline-offset-4 transition-colors hover:text-accent"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot — bots fill this, humans never see it */}
      <input
        type="checkbox"
        name="botcheck"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block font-mono text-xs text-muted-foreground">
            name
          </span>
          <input
            type="text"
            name="name"
            required
            autoComplete="name"
            placeholder="Your name"
            className={fieldClass}
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block font-mono text-xs text-muted-foreground">
            email
          </span>
          <input
            type="email"
            name="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            className={fieldClass}
          />
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block font-mono text-xs text-muted-foreground">
          message
        </span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="What would you like to talk about?"
          className={`${fieldClass} resize-y`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="font-mono text-xs text-rose-400">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-[0_0_22px_-4px_rgb(var(--accent)/0.65)] active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "sending" ? "sending…" : "send message →"}
      </button>
    </form>
  );
}
