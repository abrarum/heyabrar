import { posts, preview } from "@/lib/posts.json"
import { WORK } from "@/lib/work"

export default function sitemap() {
  const baseUrl = "https://heyabrar.com"

  const articles = preview ? [] : posts
  return [
    ...(articles.length ? [{ url: baseUrl + "/blog" }] : []),
    ...articles.map((p) => ({
      url: baseUrl + "/blog/" + p.slug,
      lastModified: new Date(p.updatedAt || p.publishedAt),
    })),
    ...[...new Set(articles.map((p) => p.category))]
      .filter((key) => articles.filter((p) => p.category === key).length >= 3)
      .map((key) => ({ url: baseUrl + "/blog/topic/" + key })),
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
