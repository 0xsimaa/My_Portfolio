import Link from "next/link";
import type { CSSProperties } from "react";
import { GlitchAvatar } from "@/components/glitch-avatar";
import { Tilt } from "@/components/tilt";
import { Typewriter } from "@/components/typewriter";
import { site, socials } from "@/content/data/site";

/** Staggered entrance delay for the hero elements */
const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` } as CSSProperties);

export default function ProfilePage() {
  return (
    <section className="not-prose flex min-h-[78vh] flex-col items-center justify-center px-4 text-center">
      {/* The portrait tilts toward the cursor; the glitch reveal lives inside */}
      <div className="animate-enter mb-10" style={enter(0)}>
        <Tilt max={16} scale={1.06}>
          <GlitchAvatar
            src="/static/images/ayanokoji.jpg"
            altSrc="/static/images/kiyotaka-ayanokoji.jpeg"
            alt={`${site.name} — portrait`}
            size={176}
            priority
          />
        </Tilt>
      </div>

      <div className="relative">
        {/* Soft scrim so the text stays legible over the backdrop */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-12 -inset-y-8 -z-10 bg-[radial-gradient(ellipse_at_center,rgb(var(--background)/0.88),transparent_75%)]"
        />

        <h1
          data-text={`${site.wordmark.prefix}${site.wordmark.dot}${site.wordmark.suffix}`}
          aria-label={site.name}
          className="glitch animate-enter font-mono text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
          style={enter(80)}
        >
          {site.wordmark.prefix}
          <span className="text-accent">{site.wordmark.dot}</span>
          {site.wordmark.suffix}
        </h1>

        <p
          className="animate-enter mt-3 font-mono text-sm text-muted-foreground sm:text-base"
          style={enter(160)}
        >
          <span className="text-accent">~$</span> whoami{" "}
          <Typewriter phrases={site.taglines} className="text-foreground" />
        </p>

        {/* Status pill */}
        <div className="animate-enter mt-5 flex justify-center" style={enter(240)}>
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent transition-shadow hover:shadow-[0_0_18px_-4px_rgb(var(--accent)/0.6)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            {site.status}
          </span>
        </div>

        <p
          className="animate-enter mt-5 font-mono text-sm text-muted-foreground sm:text-base"
          style={enter(320)}
        >
          <span className="text-accent">&gt;</span> {site.tagline}
        </p>

        {/* Primary calls to action */}
        <div
          className="animate-enter mt-8 flex flex-wrap items-center justify-center gap-3"
          style={enter(400)}
        >
          <Link
            href="/blog"
            className="rounded-md bg-accent px-4 py-2 font-mono text-sm font-medium text-accent-foreground transition-all hover:bg-accent/90 hover:shadow-[0_0_22px_-4px_rgb(var(--accent)/0.65)] active:scale-95"
          >
            View Blogs →
          </Link>
          <Link
            href="/about#projects"
            className="rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent hover:shadow-[0_0_18px_-6px_rgb(var(--accent)/0.6)] active:scale-95"
          >
            View Projects →
          </Link>
          <Link
            href="/certifications"
            className="rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent hover:shadow-[0_0_18px_-6px_rgb(var(--accent)/0.6)] active:scale-95"
          >
            View Certifications →
          </Link>
          <Link
            href="/contact"
            className="rounded-md border border-border px-4 py-2 font-mono text-sm text-foreground transition-all hover:border-accent hover:bg-accent/10 hover:text-accent hover:shadow-[0_0_18px_-6px_rgb(var(--accent)/0.6)] active:scale-95"
          >
            Contact
          </Link>
        </div>

        {/* Socials */}
        <div
          className="animate-enter mt-7 flex items-center justify-center gap-5"
          style={enter(480)}
        >
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("mailto:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              aria-label={social.label}
              title={social.label}
              className="text-muted-foreground transition-all duration-200 hover:-translate-y-1 hover:text-accent hover:drop-shadow-[0_0_8px_rgb(var(--accent)/0.7)]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d={social.path} />
              </svg>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
