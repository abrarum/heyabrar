import { topicKey, topicPath, topicSlug } from "@/lib/routes.mjs"
import { blogLanguages } from "@/lib/languages"
import { posts, preview, blogPairs } from "@/lib/posts.json"
import { topics } from "@/lib/topics.mjs"
import { notFound } from "next/navigation"
import Library from "../../Library"
export const generateStaticParams = () =>
  [...new Set(posts.map((p) => p.category))].map((topic) => ({ topic: topicSlug(topic) }))
export async function generateMetadata({ params }) {
  const topic = topicKey((await params).topic)
  if (!Object.hasOwn(topics, topic)) notFound()
  return {
    title: topics[topic] + " articles | HeyAbrar",
    alternates: { canonical: topicPath(topic), languages: blogLanguages(topicPath(topic), blogPairs) },
    robots: {
      index: !preview && posts.filter((p) => p.category === topic).length >= 3,
    },
  }
}
export default async function Topic({ params }) {
  const topic = topicKey((await params).topic)
  if (!Object.hasOwn(topics, topic)) notFound()
  if (!posts.some((p) => p.category === topic)) notFound()
  return (
    <Library
      topic={topic}
      items={posts.map((p) => ({ ...p, html: undefined, toc: undefined }))}
    />
  )
}
