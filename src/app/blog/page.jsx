import { posts, preview } from "@/lib/posts.json"
import Library from "./Library"
export const metadata = {
  title: "AI product engineering blog | HeyAbrar",
  description:
    "Practical notes on building AI products, enterprise search and Shopify apps.",
  robots: { index: !preview && posts.length > 0 },
  alternates: {
    canonical: "/blog",
    types: { "application/rss+xml": "/blog/feed.xml" },
  },
}
export default function Blog() {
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
          minutes,
        }),
      )}
    />
  )
}
