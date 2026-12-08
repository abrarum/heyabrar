import { posts, preview, germanPosts } from "@/lib/posts.json"
import { WORK } from "@/lib/work"
import { germanPath, topicPath } from "@/lib/german-routes.mjs"

export default function sitemap() {
  const base = "https://heyabrar.com"
  const pages = ["/", "/work", "/rag-consulting", "/shopify-custom-app-development", ...WORK.map(w => "/work/" + w.slug)]
  const entries = pages.flatMap(path => [
    { url: path === "/" ? base : base + path },
    { url: base + germanPath(path) },
  ])
  if (!preview) {
    for (const [root, list] of [["/blog", posts], ["/de/blog", germanPosts]]) {
      if (!list.length) continue
      entries.push({ url: base + root })
      const counts = new Map()
      for (const post of list) {
        entries.push({
          url: base + root + "/" + post.slug,
          lastModified: new Date(post.updatedAt || post.publishedAt),
        })
        counts.set(post.category, (counts.get(post.category) || 0) + 1)
      }
      for (const [key, count] of counts) {
        if (count >= 3)
          entries.push({ url: base + (root === "/blog" ? "/blog/topic/" + key : topicPath(key)) })
      }
    }
  }
  return entries
}
