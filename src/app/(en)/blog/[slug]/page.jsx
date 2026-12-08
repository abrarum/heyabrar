import { projectPath, topicPath } from "@/lib/routes.mjs"
import ArticleBody from "../ArticleBody"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { blogLanguages } from "@/lib/languages"
import { posts, preview, blogPairs } from "@/lib/posts.json"
import { topics, offers } from "@/lib/topics.mjs"
import { getWorkBySlug } from "@/lib/work"
import { Card } from "../Library"

const base = "https://heyabrar.com"
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }))
async function article(params) {
  const { slug } = await params
  const p = posts.find((post) => post.slug === slug)
  if (!p) notFound()
  return p
}
export async function generateMetadata({ params }) {
  const p = await article(params)
  const url = base + "/blog/" + p.slug
  return {
    title: p.title + " | HeyAbrar",
    description: p.description,
    robots: { index: !preview },
    alternates: { canonical: url, languages: blogLanguages("/blog/" + p.slug, blogPairs) },
    openGraph: {
      type: "article",
      title: p.title,
      url,
      images: [{ url: base + p.coverImage, alt: p.coverAlt }],
      publishedTime: p.publishedAt,
      modifiedTime: p.updatedAt || p.publishedAt,
    },
  }
}
export default async function Post({ params }) {
  const p = await article(params)
  const study = getWorkBySlug(p.caseStudy)
  const [href, label] = offers[p.service]
  const url = base + "/blog/" + p.slug
  const topic = topicPath(p.category)
  const crumbs = [
    ["Home", "/"],
    ["Blog", "/blog"],
    [topics[p.category], topic],
    [p.title, "/blog/" + p.slug],
  ]
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: p.title,
      image: base + p.coverImage,
      datePublished: p.publishedAt,
      dateModified: p.updatedAt || p.publishedAt,
      mainEntityOfPage: url,
      author: { "@type": "Person", "@id": "https://heyabrar.com/#abrar", name: "Abrar Ahmed", url: base + "/#about" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, path], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: base + path,
      })),
    },
  ]
  const related = posts
    .filter((q) => q.slug !== p.slug && q.category === p.category)
    .slice(0, 3)
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replaceAll("<", "\\u003c"),
        }}
      />
      <div className="read-progress" />
      <nav>
        {crumbs.slice(0, 3).map(([name, path]) => (
          <Link key={path} href={path}>
            {name}
          </Link>
        ))}
      </nav>
      {preview && <strong>Local preview · {"draft" === p.status ? "Draft" : p.status}</strong>}
      <h1>{p.title}</h1>
      <p>{p.description}</p>
      <small>
        By <Link href="/#about">Abrar Ahmed</Link> · <time dateTime={p.publishedAt}>{p.displayDate}</time> · {p.minutes} min
        read {p.updatedAt && " · " + "Updated" + " " + p.displayUpdated}
      </small>
      <Image
        className="cover"
        src={p.coverImage}
        alt={p.coverAlt}
        width={1200}
        height={675}
        unoptimized
      />
      <div className="reading">
        <aside>
          {p.toc.length > 0 && (
            <details open>
              <summary>On this page</summary>
              {p.toc
                .filter((h) => h.n === 2)
                .map((h) => (
                  <a key={h.anchor} href={"#" + h.anchor}>
                    {h.label}
                  </a>
                ))}
            </details>
          )}
        </aside>
        <article>
          <ArticleBody key={p.slug} html={p.html} slug={p.slug} />
          <blockquote>
            <small>From my work · {study.shortTitle}</small>
            <p>{study.summary}</p>
            <Link href={projectPath(study.slug)}>Read the case study →</Link>
          </blockquote>
          <p>
            <Link href="/#about">About Abrar Ahmed</Link> · Independent AI product
            architect and engineer. I work directly with founders and software
            teams from design through deployment.
          </p>
          <Link className="journal-action" href={href}>
            {p.service === "rag" ? label : p.ctaLabel || label} →
          </Link>
        </article>
      </div>
      {related.length > 0 && (
        <>
          <h2>Related reading</h2>
          <div className="stories">
            {related.map((q) => (
              <Card
                key={q.slug}
                p={{ ...q, html: undefined, toc: undefined }}
              />
            ))}
          </div>
        </>
      )}
    </>
  )
}
