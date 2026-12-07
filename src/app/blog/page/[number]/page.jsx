import { notFound } from "next/navigation"
import { posts, preview } from "@/lib/posts.json"
import Library from "../../Library"
const total = Math.ceil(posts.length / 9)
export function generateStaticParams() {
  return Array.from({ length: Math.max(0, total - 1) }, (_, i) => ({
    number: String(i + 2),
  }))
}
export async function generateMetadata({ params }) {
  const { number } = await params
  return {
    title: "AI product engineering articles | Page " + number,
    robots: { index: !preview },
    alternates: { canonical: "/blog/page/" + number },
  }
}
export default async function Archive({ params }) {
  const { number } = await params
  if (
    !/^[1-9]\d*$/.test(number) ||
    Number(number) < 2 ||
    Number(number) > total
  )
    notFound()
  return (
    <Library
      initial={Number(number) - 1}
      items={posts.map((p) => ({ ...p, html: undefined, toc: undefined }))}
    />
  )
}
