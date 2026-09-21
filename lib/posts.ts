import { allPosts, type Post } from "contentlayer/generated"

/** Posts in this category are also listed on /ctf. */
export const CTF_CATEGORY = "CTF"

/** Drafts never ship; newest first. */
export function publishedPosts(): Post[] {
  return allPosts
    .filter((post) => !post.draft)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date))
}

export function ctfPosts(): Post[] {
  return publishedPosts().filter((post) => post.category === CTF_CATEGORY)
}

export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
}
