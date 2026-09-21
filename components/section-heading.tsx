import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Shown after the shell prompt, e.g. `cat projects.md` */
  command: string;
  title: string;
  description?: ReactNode;
  /** Renders as an <h1> on a page header, <h2> inside a page */
  as?: "h1" | "h2";
  className?: string;
}

/**
 * Shared page/section header: a dim shell prompt above the real heading, so
 * every route opens the same way without repeating the markup.
 */
export function SectionHeading({
  command,
  title,
  description,
  as: Tag = "h1",
  className = "",
}: SectionHeadingProps) {
  return (
    <div className={`not-prose ${className}`}>
      <p className="font-mono text-xs text-muted-foreground">
        <span className="text-accent">~$</span> {command}
      </p>
      <Tag className="mt-2 font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {title}
      </Tag>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
}
