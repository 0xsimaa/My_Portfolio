import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { allPosts } from "contentlayer/generated";
import { Mdx } from "@/components/mdx-components";
import { formatDate, publishedPosts } from "@/lib/posts";
import { site } from "@/content/data/site";

interface PostPageProps {
  params: Promise<{ slug: string[] }>;
}

async function getPostFromParams(params: PostPageProps["params"]) {
  const { slug } = await params;
  const slugAsParams = slug.join("/");
  return allPosts.find((post) => post.slugAsParams === slugAsParams);
}

/**
 * Only published posts get a route in production, so a `draft: true` post is
 * unreachable even by its exact URL. In dev every post still resolves, so a
 * draft can be previewed while it is being written.
 */
export const dynamicParams = false;

export async function generateStaticParams() {
  // Drafts are routable in dev so they can be previewed while being written,
  // and dropped from the production build entirely.
  const posts =
    process.env.NODE_ENV === "development" ? allPosts : publishedPosts();

  return posts.map((post) => ({ slug: post.slugAsParams.split("/") }));
}

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const post = await getPostFromParams(params);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      url: `${site.url}/posts/${post.slugAsParams}`,
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const post = await getPostFromParams(params);
  if (!post) notFound();

  return (
    <article className="mx-auto max-w-3xl">
      <header className="not-prose mb-10">
        <Link
          href="/blog"
          className="font-mono text-xs text-muted-foreground transition-colors hover:text-accent"
        >
          ← back to blog
        </Link>

        <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {post.title}
        </h1>

        <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-xs text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.category && (
            <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-accent">
              {post.category}
            </span>
          )}
          {post.event && <span>· {post.event}</span>}
          {post.difficulty && <span>· {post.difficulty}</span>}
        </div>

        {post.description && (
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            {post.description}
          </p>
        )}

        {post.tags && post.tags.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="rounded border border-border bg-muted/50 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                #{tag}
              </li>
            ))}
          </ul>
        )}
      </header>

      <div className="prose prose-zinc max-w-none dark:prose-invert">
        <Mdx code={post.body.code} />
      </div>
    </article>
  );
}
