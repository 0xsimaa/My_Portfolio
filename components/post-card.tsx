import Link from "next/link";

export interface PostCardData {
  title: string;
  description?: string;
  date: string;
  slugAsParams: string;
  tags?: string[];
  category?: string;
  event?: string;
  difficulty?: string;
  /** Reading time in minutes */
  minutes: number;
}

/** Mono glyph per category for the row tile; unknown categories fall back to "#". */
const glyphs: Record<string, string> = {
  "CTF Writeup": ">_",
  CTF: ">_",
  Research: "{}",
};

/** "Dec 05, 2026", pinned to UTC so server and client render the same day. */
function formatRowDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
}

/**
 * One row in the /blog listing: glyph tile and date on the left, title,
 * description and tags in the middle, reading time on the right.
 */
export function PostCard({
  post,
  latest = false,
}: {
  post: PostCardData;
  latest?: boolean;
}) {
  const date = formatRowDate(post.date);

  return (
    <Link
      href={`/posts/${post.slugAsParams}`}
      className="group grid grid-cols-[2.75rem_minmax(0,1fr)_auto] items-start gap-x-4 py-5 sm:grid-cols-[11rem_minmax(0,1fr)_auto] sm:gap-x-8"
    >
      <div className="flex items-center gap-4">
        <span
          aria-hidden
          className="flex h-11 w-11 shrink-0 items-center justify-center border border-border font-mono text-sm font-bold text-muted-foreground transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-accent-foreground"
        >
          {(post.category && glyphs[post.category]) ?? "#"}
        </span>
        <time
          dateTime={post.date}
          className="hidden whitespace-nowrap font-mono text-sm text-muted-foreground sm:block"
        >
          {date}
        </time>
      </div>

      <div className="min-w-0">
        {(latest || post.category || post.event || post.difficulty) && (
          <div className="flex flex-wrap items-center gap-px font-mono text-[11px]">
            {latest && (
              <span className="bg-foreground px-2 py-[3px] text-background">
                Latest
              </span>
            )}
            {post.category && (
              <span className="border border-accent/40 bg-accent/10 px-2 py-0.5 text-accent">
                {post.category}
              </span>
            )}
            {post.event && (
              <span className="px-2 py-0.5 text-muted-foreground">{post.event}</span>
            )}
            {post.difficulty && (
              <span className="px-2 py-0.5 text-muted-foreground">
                · {post.difficulty}
              </span>
            )}
          </div>
        )}

        <h3 className="mt-2 text-lg font-medium leading-7 tracking-tight text-foreground transition-colors group-hover:text-accent">
          {post.title}
        </h3>

        <time
          dateTime={post.date}
          className="mt-1 block font-mono text-xs text-muted-foreground sm:hidden"
        >
          {date}
        </time>

        {post.description && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {post.description}
          </p>
        )}

        {post.tags && post.tags.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </div>

      <span className="whitespace-nowrap pt-2 font-mono text-sm text-muted-foreground">
        {post.minutes}
        <span className="sm:hidden"> min</span>
        <span className="hidden sm:inline">
          {post.minutes === 1 ? " minute" : " minutes"}
        </span>
      </span>
    </Link>
  );
}
