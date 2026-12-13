"use client";

import { useMemo, useState } from "react";
import { PostCard, type PostCardData } from "@/components/post-card";
import { Reveal } from "@/components/reveal";

/**
 * Searchable, tag-filterable post list. Receives a lean, serializable index
 * from the server page — never the compiled MDX bodies.
 */
export function BlogList({ posts }: { posts: PostCardData[] }) {
  const [query, setQuery] = useState("");
  const [tag, setTag] = useState("All");

  const tags = useMemo(
    () =>
      Array.from(new Set(posts.flatMap((post) => post.tags ?? []))).sort((a, b) =>
        a.localeCompare(b)
      ),
    [posts]
  );

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesQuery =
        needle === "" ||
        post.title.toLowerCase().includes(needle) ||
        (post.description ?? "").toLowerCase().includes(needle);
      const matchesTag = tag === "All" || (post.tags ?? []).includes(tag);
      return matchesQuery && matchesTag;
    });
  }, [posts, query, tag]);

  const chipClass = (isActive: boolean) =>
    `rounded-full border px-3 py-1 font-mono text-xs transition-colors ${
      isActive
        ? "border-accent/60 bg-accent/15 text-accent"
        : "border-border bg-muted/40 text-muted-foreground hover:border-accent/50 hover:text-accent"
    }`;

  return (
    <div>
      {/* Terminal-prompt search */}
      <div className="not-prose mt-8">
        <label className="flex items-center gap-2 rounded-lg border border-border bg-muted/60 px-3 py-2.5 font-mono text-sm transition-colors focus-within:border-accent focus-within:ring-2 focus-within:ring-ring/40">
          <span className="shrink-0 text-accent">$</span>
          <span className="hidden shrink-0 text-muted-foreground sm:inline">
            grep -i
          </span>
          <input
            type="text"
            aria-label="Search posts"
            placeholder='"search posts..."'
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            className="w-full bg-transparent text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
          />
        </label>
      </div>

      {tags.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {["All", ...tags].map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTag(item)}
              aria-pressed={tag === item}
              className={chipClass(tag === item)}
            >
              {item === "All" ? "All" : `#${item}`}
            </button>
          ))}
        </div>
      )}

      {filtered.length > 0 ? (
        // Hovering a row (on a real pointer) dims the others, as in a reading list
        <ul className="group/list mt-8 border-t border-border">
          {filtered.map((post, index) => (
            <li
              key={post.slugAsParams}
              className="border-b border-border transition-opacity duration-300 focus-within:!opacity-100 hover:!opacity-100 [@media(hover:hover)_and_(pointer:fine)]:group-hover/list:opacity-40"
            >
              <Reveal delay={index * 60}>
                <PostCard
                  post={post}
                  latest={post.slugAsParams === posts[0]?.slugAsParams}
                />
              </Reveal>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-xl border border-dashed border-border bg-muted/20 p-8 text-center">
          <p className="font-mono text-sm text-muted-foreground">
            <span className="text-accent">~$</span>{" "}
            {posts.length === 0
              ? "ls: no posts published yet"
              : "grep: no matches"}
          </p>
          {posts.length === 0 && (
            <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
              Add an MDX file under{" "}
              <code className="text-accent">content/posts/</code> with a title
              and date in its frontmatter and it shows up here.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
