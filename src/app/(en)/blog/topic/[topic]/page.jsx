import { blogLanguages } from "@/lib/languages"
import { posts, preview, blogPairs } from "@/lib/posts.json"
import { topics } from "@/lib/topics.mjs"
import { notFound } from "next/navigation"
import Library from "../../Library"
export const generateStaticParams = () =>
  [...new Set(posts.map((p) => p.category))].map((topic) => ({ topic }))
export async function generateMetadata({ params }) {
  const { topic } = await params
  return {
    title: topics[topic] + " articles | HeyAbrar",
    alternates: { canonical: "/blog/topic/" + topic, languages: blogLanguages("/blog/topic/" + topic, blogPairs) },
    robots: {
      index: !preview && posts.filter((p) => p.category === topic).length >= 3,
    },
  }
}
export default async function Topic({ params }) {
  const { topic } = await params
  if (!posts.some((p) => p.category === topic)) notFound()
  return (
    <Library
      topic={topic}
      items={posts.map((p) => ({ ...p, html: undefined, toc: undefined }))}
    />
  )
}
