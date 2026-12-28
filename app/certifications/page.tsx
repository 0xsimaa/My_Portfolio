import type { Metadata } from "next";
import Image from "next/image";
import { CertZoom } from "@/components/cert-zoom";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { TerminalBanner } from "@/components/terminal-banner";
import { Tilt } from "@/components/tilt";
import { certifications } from "@/content/data/experience";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "ISO/IEC 27001:2022 Information Security Associate (SkillFront) — credentials held by Mahaavia Imran.",
};

export default function CertificationsPage() {
  return (
    <div>
      <SectionHeading
        command="ls -la ~/certs"
        title="Certifications"
        description="Verified credentials. Click any certificate to enlarge it."
      />

      <div className="mt-8">
        <TerminalBanner
          command={`ls ~/certs  →  ${certifications.length} ${
            certifications.length === 1 ? "entry" : "entries"
          }`}
          label="~/certs"
          subtitle="verified credentials"
        />
      </div>

      <section className="not-prose grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((cert, index) => (
          <Reveal key={cert.name} delay={index * 70} className="h-full">
            <Tilt max={9} scale={1.03} className="group h-full">
              <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-muted/40 transition-colors duration-300 hover:border-accent/60 hover:shadow-[0_10px_45px_-12px_rgb(var(--accent)/0.5)]">
                {/* Cursor-following glow, fed by Tilt's --mx / --my */}
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgb(var(--accent) / 0.16), transparent 70%)",
                  }}
                />

                {/* Window chrome */}
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-accent/80" />
                  <span className="ml-2 truncate font-mono text-xs text-muted-foreground">
                    {cert.issuer} · {cert.year}
                  </span>
                </div>

                {cert.image ? (
                  <CertZoom
                    src={cert.image}
                    title={cert.name}
                    description={`${cert.issuer} · ${cert.year}`}
                  >
                    <div className="relative aspect-[16/10] w-full bg-background/60">
                      <Image
                        src={cert.image}
                        alt={cert.name}
                        fill
                        sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw"
                        className="object-contain p-3 transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>
                  </CertZoom>
                ) : (
                  <div className="flex aspect-[16/10] w-full items-center justify-center bg-background/60 font-mono text-xs text-muted-foreground">
                    no badge image yet
                  </div>
                )}

                <div className="border-t border-border p-4">
                  <h2 className="font-mono text-base font-bold leading-snug text-foreground transition-colors group-hover:text-accent">
                    {cert.name}
                  </h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {cert.focus}
                  </p>
                  {cert.credentialId && (
                    <p className="mt-2 font-mono text-xs text-muted-foreground">
                      ID: {cert.credentialId}
                    </p>
                  )}
                  {cert.url && (
                    <a
                      href={cert.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-block font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
                    >
                      Verify credential →
                    </a>
                  )}
                </div>
              </article>
            </Tilt>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
