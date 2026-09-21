import Link from "next/link";
import { SpotlightCard } from "@/components/spotlight-card";
import { formatDate } from "@/lib/posts";

export interface PostCardData {
  title: string;
  description?: string;
  date: string;
  slugAsParams: string;
  tags?: string[];
  category?: string;
  event?: string;
  difficulty?: string;
}

/** One entry in the /blog and /ctf listings. */
export function PostCard({ post }: { post: PostCardData }) {
  return (
    <SpotlightCard className="h-full">
      <Link
        href={`/posts/${post.slugAsParams}`}
        className="flex h-full flex-col p-5"
      >
        <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-muted-foreground">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          {post.category && (
            <span className="rounded-full border border-accent/40 bg-accent/10 px-2 py-0.5 text-accent">
              {post.category}
            </span>
          )}
          {post.event && <span>· {post.event}</span>}
          {post.difficulty && <span>· {post.difficulty}</span>}
        </div>

        <h3 className="mt-2 font-mono text-lg font-semibold tracking-tight text-foreground transition-colors group-hover:text-accent">
          {post.title}
        </h3>

        {post.description && (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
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
      </Link>
    </SpotlightCard>
  );
}
