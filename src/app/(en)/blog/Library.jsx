"use client"
import { topicPath } from "@/lib/routes.mjs"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { topics } from "@/lib/topics.mjs"

export function Card({ p }) {
  return (
    <Link className="story" href={"/blog/" + p.slug}>
      <Image
        src={p.coverImage}
        alt={p.coverAlt}
        width={800}
        height={450}
        unoptimized
      />
      <div>
        <small>
          {topics[p.category]} · <time dateTime={p.publishedAt}>{p.displayDate}</time> · {p.minutes} min read
        </small>
        <h2>{p.title}</h2>
        <p>{p.description}</p>
      </div>
    </Link>
  )
}

export default function Library({ items, topic, initial = 0 }) {
  const [query, search] = useState("")
  const [page, go] = useState(initial)
  const results = items.filter(
    (p) =>
      (!topic || p.category === topic) &&
      [p.title, p.description, ...(p.tags || [])]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  )
  const feature = !query && !topic && results.find((p) => p.featured)
  const list = feature
    ? [feature, ...results.filter((p) => p !== feature)]
    : results
  return (
    <>
      <small>HeyAbrar / Blog</small>
      <h1>{topics[topic] || "Notes on building AI products"}</h1>
      <p>
        Field notes from client projects, experiments and the decisions behind
        them.
      </p>
      <nav>
        <Link href="/blog">All articles</Link>
        {Object.keys(topics)
          .filter((k) => items.some((p) => p.category === k))
          .map((k) => (
            <Link key={k} href={topicPath(k)}>
              {topics[k]}
            </Link>
          ))}
        <a href="/blog/feed.xml">RSS</a>
      </nav>
      <input
        type="search"
        aria-label="Search articles"
        placeholder="Search articles…"
        value={query}
        onChange={(e) => {
          search(e.target.value)
          go(0)
        }}
      />
      {feature && page === 0 && (
        <div className="lead-story">
          <Card p={feature} />
        </div>
      )}
      <div className="stories">
        {list
          .slice(page * 9, page * 9 + 9)
          .filter((p) => p !== feature)
          .map((p) => (
            <Card p={p} key={p.slug} />
          ))}
      </div>
      {!results.length && (
        <p>
          {query
            ? "No matches. Try a different search."
            : "The first articles are in progress."}
        </p>
      )}
      {!query && !topic ? (
        <nav>
          {page > 0 && (
            <Link href={page === 1 ? "/blog" : "/blog/page/" + page}>
              Previous
            </Link>
          )}
          {list.length > (page + 1) * 9 && (
            <Link href={"/blog/page/" + (page + 2)}>Next</Link>
          )}
        </nav>
      ) : (
        <nav>
          {page > 0 && <button onClick={() => go(page - 1)}>Previous</button>}
          {list.length > (page + 1) * 9 && (
            <button onClick={() => go(page + 1)}>Next</button>
          )}
        </nav>
      )}
      <Link className="journal-action" href="/#contact">
        Discuss your project →
      </Link>
    </>
  )
}
