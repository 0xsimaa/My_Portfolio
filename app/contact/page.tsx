import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { SectionHeading } from "@/components/section-heading";
import { site, socials } from "@/content/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} — ${site.email}`,
};

export default function ContactPage() {
  return (
    <div>
      <SectionHeading
        command="mail -s 'hello'"
        title="Contact"
        description="Open to summer internships, offensive security work and CTF collaboration. Drop a message below, or reach me directly."
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <ContactForm />

        <aside className="not-prose space-y-6">
          <div className="rounded-xl border border-border bg-muted/30 p-5 font-mono text-sm">
            <p className="text-xs text-muted-foreground">direct</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 block break-all text-accent underline-offset-4 hover:underline"
            >
              {site.email}
            </a>
            <p className="mt-4 text-xs text-muted-foreground">based in</p>
            <p className="mt-1 text-foreground">{site.location}</p>
          </div>

          <div className="rounded-xl border border-border bg-muted/30 p-5">
            <p className="font-mono text-xs text-muted-foreground">elsewhere</p>
            <ul className="mt-3 space-y-2.5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={
                      social.href.startsWith("mailto:") ? undefined : "_blank"
                    }
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 font-mono text-sm text-muted-foreground transition-colors hover:text-accent"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-4 w-4 shrink-0"
                      aria-hidden="true"
                    >
                      <path d={social.path} />
                    </svg>
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-xl border border-accent/40 bg-accent/10 p-5 font-mono text-sm text-accent transition-colors hover:bg-accent/15"
          >
            Download CV (PDF) →
          </a>
        </aside>
      </div>
    </div>
  );
}
