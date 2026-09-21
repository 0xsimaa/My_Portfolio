import type { MetadataRoute } from "next"
import { publishedPosts } from "@/lib/posts"
import { site } from "@/content/data/site"

const routes = ["", "/about", "/certifications", "/blog", "/contact"]

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  return [
    ...routes.map((route) => ({
      url: `${site.url}${route}`,
      lastModified: now,
    })),
    ...publishedPosts().map((post) => ({
      url: `${site.url}/posts/${post.slugAsParams}`,
      lastModified: new Date(post.date),
    })),
  ]
}
