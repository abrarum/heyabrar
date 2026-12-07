import { blogLanguages } from "@/lib/languages"
import { posts, preview, blogPairs } from "@/lib/posts.json"
import { notFound } from "next/navigation"
import Library from "./Library"
export const metadata = {
  title: "AI product engineering blog | HeyAbrar",
  description:
    "Practical notes on building AI products, enterprise search and Shopify apps.",
  robots: { index: !preview && posts.length > 0 },
  alternates: {
    canonical: "/blog",
    languages: blogLanguages("/blog", blogPairs),
    types: { "application/rss+xml": "/blog/feed.xml" },
  },
}
export default function Blog() {
  if (!posts.length) notFound()
  return (
    <Library
      items={posts.map(
        ({
          slug,
          title,
          description,
          category,
          tags,
          coverImage,
          coverAlt,
          featured,
          publishedAt,
          displayDate,
          minutes,
        }) => ({
          slug,
          title,
          description,
          category,
          tags,
          coverImage,
          coverAlt,
          featured,
          publishedAt,
          displayDate,
          minutes,
        }),
      )}
    />
  )
}
