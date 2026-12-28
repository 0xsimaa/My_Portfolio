import type { Metadata } from "next";
import { allPages } from "contentlayer/generated";
import { notFound } from "next/navigation";
import { Mdx } from "@/components/mdx-components";
import { ProjectGrid } from "@/components/project-grid";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SpotlightCard } from "@/components/spotlight-card";
import { TerminalBanner } from "@/components/terminal-banner";
import { site } from "@/content/data/site";
import { noteRepos } from "@/content/data/notes";
import { skillGroups } from "@/content/data/skills";
import {
  education,
  experience,
} from "@/content/data/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "Everything in one place — projects, experience, education, skills, certifications and training.",
};

export default function AboutPage() {
  const page = allPages.find((doc) => doc.slugAsParams === "about");
  if (!page) notFound();

  return (
    <div className="space-y-16">
      <SectionHeading
        command="cat ~/about.md"
        title="About"
        description={`${site.role} · ${site.location}`}
      />

      <TerminalBanner
        command="whoami && cat about.mdx"
        label="~/about.mdx"
        subtitle="Mahaavia Imran aka 0xSimaa"
      />

      <section className="prose prose-zinc max-w-none dark:prose-invert">
        <Mdx code={page.body.code} />
      </section>

      {/* ==================== Projects ==================== */}
      <section id="projects">
        <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground">
          Projects
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Security tooling built for real engagements, university labs and
          research. Work whose source is not public is marked{" "}
          <span className="font-mono text-xs">source private</span> rather than
          linked.
        </p>
        <ProjectGrid />
      </section>

      {/* ==================== Experience ==================== */}
      <section>
        <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground">
          Experience
        </h2>
        <ol className="mt-8">
          {experience.map((entry, i) => (
            <li key={entry.role} className="group grid gap-x-6 sm:grid-cols-[9rem_2.5rem_1fr]">
              <p className="hidden pt-5 text-right font-mono text-xs text-muted-foreground sm:block">{entry.period}</p>
              <div aria-hidden className="relative hidden justify-center sm:flex">
                {i < experience.length - 1 && <span className="absolute bottom-0 top-12 w-px bg-accent/30" />}
                <span className={`relative mt-2.5 flex h-10 w-10 items-center justify-center rounded-lg border border-accent/60 font-mono text-xs transition-colors group-hover:bg-accent group-hover:text-accent-foreground ${entry.current ? "bg-accent/15 text-accent shadow-[0_0_16px_-4px_rgb(var(--accent))]" : "text-accent"}`}>{String(i + 1).padStart(2, "0")}</span>
              </div>
              <div className="mb-5 rounded-xl border border-border bg-muted/20 p-5 transition-all group-hover:translate-x-1 group-hover:border-accent/60">
                <p className="mb-1 font-mono text-xs text-accent sm:hidden">{entry.period}</p>
                <h3 className="font-mono text-base font-semibold text-foreground">{entry.role}</h3>
                <p className="mt-1 text-sm text-accent">{entry.org}</p>
                <ul className="mt-3 space-y-1.5">
                  {entry.points.map((pt) => (
                    <li key={pt} className="text-sm leading-relaxed text-muted-foreground">{pt}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ==================== Education ==================== */}
      <section>
        <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground">
          Education
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {education.map((entry) => (
            <div
              key={entry.degree}
              className="rounded-xl border border-border bg-muted/30 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-mono text-base font-semibold text-foreground">
                  {entry.degree}
                </h3>
                {entry.current && (
                  <span className="shrink-0 rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">
                    current
                  </span>
                )}
              </div>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {entry.school} · {entry.location}
              </p>
              <p className="mt-1 font-mono text-xs text-muted-foreground">
                {entry.period}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== Skills ==================== */}
      <section>
        <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground">
          Technical Skills
        </h2>
        <div className="mt-6 space-y-5">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h3 className="font-mono text-sm text-accent">{group.title}</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded border border-border bg-muted/50 px-2.5 py-1 font-mono text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ==================== Notes & research ==================== */}
      <section id="notes">
        <h2 className="font-mono text-2xl font-bold tracking-tight text-foreground">
          Notes & Research
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Working notes kept in public on GitHub — references I actually use,
          not polished write-ups.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          {noteRepos.map((repo, index) => (
            <Reveal key={repo.name} delay={index * 60}>
              <SpotlightCard className="h-full">
                <a
                  href={repo.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col p-5"
                >
                  <h3 className="font-mono text-base font-semibold text-foreground transition-colors group-hover:text-accent">
                    {repo.name}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {repo.description}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {repo.topics.map((topic) => (
                      <li
                        key={topic}
                        className="rounded border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                      >
                        {topic}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 border-t border-border pt-3 font-mono text-xs text-muted-foreground">
                    View on GitHub →
                  </span>
                </a>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

    </div>
  );
}
