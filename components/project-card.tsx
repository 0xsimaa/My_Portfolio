import { SpotlightCard } from "@/components/spotlight-card";
import type { Project } from "@/content/data/projects";

/*
 * Per-category chip styling. The palette is monochrome green by design, so the
 * categories are separated by weight rather than hue — the label itself names
 * the category, so no information rides on color alone.
 */
const categoryStyles: Record<Project["category"], string> = {
  "Red Team": "border-accent/50 bg-accent/15 text-accent",
  "Blue Team": "border-border bg-muted text-muted-foreground",
  Tooling: "border-accent/50 bg-accent/15 text-accent",
  Research: "border-border bg-muted text-muted-foreground",
  Infrastructure: "border-border bg-muted text-muted-foreground",
};

/**
 * One project tile. Projects without a public repository render a "source
 * private" badge in place of the GitHub link, so nothing on the page points
 * at a URL that would 404.
 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <SpotlightCard className="h-full">
      <article id={project.slug} className="flex h-full flex-col p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h3 className="font-mono text-lg font-semibold tracking-tight text-foreground">
            {project.name}
          </h3>
          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[11px] ${
              categoryStyles[project.category]
            }`}
          >
            {project.category}
          </span>
        </div>

        <p className="mt-1 font-mono text-xs text-accent">{project.tagline}</p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="rounded border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-border pt-3 font-mono text-xs">
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-accent"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              View source
            </a>
          ) : (
            <span
              className="inline-flex items-center gap-1.5 text-muted-foreground/80"
              title="This project's source is not public"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                className="h-3.5 w-3.5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75M6.75 10.5h10.5a2.25 2.25 0 012.25 2.25v6a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 18.75v-6a2.25 2.25 0 012.25-2.25z"
                />
              </svg>
              source private
            </span>
          )}
          <span className="text-muted-foreground/70">{project.year}</span>
        </div>
      </article>
    </SpotlightCard>
  );
}
