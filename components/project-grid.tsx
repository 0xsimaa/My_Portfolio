"use client";

import { useState } from "react";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { projects, projectCategories } from "@/content/data/projects";

/**
 * The /projects grid with category filtering. Filters are derived from the
 * data file, so adding a project with a new category needs no change here.
 */
export function ProjectGrid() {
  const [active, setActive] = useState<string>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  const chipClass = (isActive: boolean) =>
    `rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
      isActive
        ? "border-accent/60 bg-accent/15 text-accent"
        : "border-border bg-muted/40 text-muted-foreground hover:border-accent/50 hover:text-accent"
    }`;

  return (
    <div>
      <div className="not-prose mt-8 flex flex-wrap gap-2">
        {["All", ...projectCategories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={chipClass(active === category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        {filtered.map((project, index) => (
          <Reveal key={project.slug} delay={index * 60}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center font-mono text-sm text-muted-foreground">
          No projects in this category yet.
        </p>
      )}
    </div>
  );
}
