import type { Metadata } from "next";
import { BlogList } from "@/components/blog-list";
import { SectionHeading } from "@/components/section-heading";
import { TerminalBanner } from "@/components/terminal-banner";
import { publishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Write-ups and notes on offensive security, red team tooling and CTF challenges.",
};

export default function BlogPage() {
  // Lean index: only serializable metadata crosses the client boundary,
  // never the compiled MDX bodies.
  const posts = publishedPosts().map((post) => ({
    title: post.title,
    description: post.description,
    date: post.date,
    slugAsParams: post.slugAsParams,
    tags: post.tags,
    category: post.category,
    event: post.event,
    difficulty: post.difficulty,
    // Frontmatter value when given, otherwise ~200 words per minute
    minutes:
      post.readingTime ??
      Math.max(1, Math.round(post.body.raw.trim().split(/\s+/).length / 200)),
  }));

  return (
    <div>
      <SectionHeading
        command="ls ~/blog"
        title="Blog"
        description="Write-ups, build notes and things worth writing down — offensive security, tooling and CTF."
      />

      <div className="mt-8">
        <TerminalBanner
          command={`ls ~/blog/*.mdx  →  ${posts.length} ${
            posts.length === 1 ? "entry" : "entries"
          }`}
          label="~/blog"
          subtitle="write-ups and notes"
        />
      </div>

      <BlogList posts={posts} />
    </div>
  );
}
