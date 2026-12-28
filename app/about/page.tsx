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
  type TimelineEntry,
} from "@/content/data/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "Everything in one place — projects, experience, education, skills, certifications and training.",
};

function TimelineItem({ entry }: { entry: TimelineEntry }) {
  return (
    <li className="relative pl-8">
      {/* Node on the rail */}
      <span
        aria-hidden
        className={`absolute left-0 top-6 z-10 flex h-3 w-3 -translate-x-[calc(50%-0.5px)] items-center justify-center rounded-full border-2 border-accent bg-background ${
          entry.current ? "shadow-[0_0_10px_rgb(var(--accent)/0.8)]" : ""
        }`}
      >
        {entry.current && (
          <span className="absolute h-3 w-3 animate-ping rounded-full bg-accent opacity-60" />
        )}
      </span>

      {/* Short connector from the rail to the card */}
      <span
        aria-hidden
        className="absolute left-1.5 top-[1.85rem] h-px w-6 bg-accent/40"
      />

      <div className="rounded-xl border border-border bg-muted/20 p-5 transition-colors hover:border-accent/50">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-mono text-base font-semibold text-foreground">
            {entry.role}
          </h3>
          <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] text-accent">
            {entry.period}
          </span>
        </div>

        <p className="mt-1.5 text-sm text-accent">
          {entry.orgUrl ? (
            <a
              href={entry.orgUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              {entry.org}
            </a>
          ) : (
            entry.org
          )}
          {entry.location && (
            <span className="text-muted-foreground"> · {entry.location}</span>
          )}
        </p>

        <ul className="mt-4 space-y-2.5">
          {entry.points.map((point) => (
            <li
              key={point}
              className="flex gap-2.5 text-sm leading-relaxed text-muted-foreground"
            >
              <span aria-hidden className="mt-0.5 shrink-0 text-accent">
                ▸
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {entry.tags && (
          <ul className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-4">
            {entry.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border bg-background/60 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}
      </div>
    </li>
  );
}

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
        <ul className="relative mt-8 space-y-6 before:absolute before:bottom-2 before:left-0 before:top-2 before:w-px before:bg-gradient-to-b before:from-accent before:via-accent/40 before:to-transparent">
          {experience.map((entry, index) => (
            <Reveal key={`${entry.role}-${entry.period}`} delay={index * 60}>
              <TimelineItem entry={entry} />
            </Reveal>
          ))}
        </ul>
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
