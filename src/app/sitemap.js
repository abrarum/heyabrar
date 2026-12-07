import { posts, preview, germanPosts } from "@/lib/posts.json"
import { WORK } from "@/lib/work"

export default function sitemap() {
  const baseUrl = "https://heyabrar.com"

  const articles = preview ? [] : posts
  return [
    ...["/de", "/de/work", "/de/shopify-custom-app-development", ...WORK.map(w => "/de/work/" + w.slug)].map(path => ({ url: baseUrl + path })),
    ...[["/blog", articles], ["/de/blog", preview ? [] : germanPosts]].flatMap(([root, list]) => [
      ...(list.length ? [{ url: baseUrl + root }] : []),
      ...list.map(p => ({
        url: baseUrl + root + "/" + p.slug,
        lastModified: new Date(p.updatedAt || p.publishedAt),
      })),
      ...[...new Set(list.map(p => p.category))]
        .filter(key => list.filter(p => p.category === key).length >= 3)
        .map(key => ({ url: baseUrl + root + "/topic/" + key })),
    ]),
    {
      url: baseUrl,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${baseUrl}/work`,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shopify-custom-app-development`,
      changeFrequency: "monthly",
      priority: 0.95,
      lastModified: new Date("2026-08-05"),
    },
    ...WORK.map((study) => ({
      url: `${baseUrl}/work/${study.slug}`,
      changeFrequency: "monthly",
      priority: 0.8,
    })),
  ]
}
