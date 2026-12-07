import { posts, preview } from "@/lib/posts.json"
export const dynamic = "force-static"
const xml = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
export function GET() {
  const items = (preview ? [] : posts).slice(0, 30).map((p) => {
    const url = "https://heyabrar.com/blog/" + p.slug
    return `<item><title>${xml(p.title)}</title><description>${xml(p.description)}</description><link>${url}</link><guid>${url}</guid><pubDate>${new Date(p.publishedAt).toUTCString()}</pubDate></item>`
  })
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>HeyAbrar</title><link>https://heyabrar.com/blog</link><description>AI product engineering</description>${items.join("")}</channel></rss>`,
    { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } },
  )
}
