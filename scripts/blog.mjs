import { germanPath, projectPath, topicPath } from "../src/lib/german-routes.mjs"
import { readBriefs, checkBrief, competitiveReview, checkTranslationApproval } from "./briefs.mjs"
import { editorial } from "./editorial.mjs"
import fs from "node:fs"
import assert from "node:assert/strict"
import Markdown from "markdown-it"
import { parse } from "yaml"
import hl from "highlight.js"
import { topics, offers } from "../src/lib/topics.mjs"
import { WORK } from "../src/lib/work.js"

const md = new Markdown({
  highlight(code, lang) {
    return hl.getLanguage(lang)
      ? hl.highlight(code, { language: lang }).value
      : ""
  },
})
editorial(md, asset)
const validDate = (d) =>
  typeof d === "string" &&
  /^\d{4}-\d{2}-\d{2}$/.test(d) &&
  Number.isFinite(Date.parse(d)) &&
  new Date(d).toISOString().slice(0, 10) === d
const arg = (name) =>
  process.argv.includes(name)
    ? process.argv[process.argv.indexOf(name) + 1]
    : null
const only = arg("--only")
const promote = arg("--promote")
const preview = process.argv.includes("--preview")
const briefs = readBriefs()
if (preview && process.argv.includes("--check")) {
  if (only) checkBrief(briefs.get(only), only)
  else for (const [slug, brief] of briefs) checkBrief(brief, slug)
}
const dir = "content/blog/"
const titles = new Set()
const links = []
function displayDate(date, language) {
  if (language !== "de") return date
  return new Intl.DateTimeFormat("de-DE", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date))
}
const posts = []
const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
function asset(url) {
  assert(
    /^\/[\w./-]+$/.test(url) &&
      !url.includes("..") &&
      fs.existsSync("public" + url),
    "Missing asset " + url,
  )
}
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith(".md"))) {
  const match = fs
    .readFileSync(dir + file, "utf8")
    .replaceAll("\r", "")
    .match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/)
  assert(match, file)
  const p = parse(match[1])
  if (file === "editorial-showcase.md" && !preview) continue
  assert(
    ["draft", "review", "scheduled", "published"].includes(p.status),
    "Invalid status " + file,
  )
  if (only === p.slug || promote === p.slug || p.status === "scheduled")
    checkTranslationApproval(p, briefs.get(p.slug), true)
  if (promote && p.slug === promote) {
    p.status = "published"
    p.publishedAt = new Date().toISOString().slice(0, 10)
  }
  assert(
    validDate(p.publishedAt) &&
      (!Object.hasOwn(p, "updatedAt") || validDate(p.updatedAt)),
    "Invalid date " + file,
  )
  assert(
    p.tags === undefined ||
      (Array.isArray(p.tags) &&
        p.tags.every((t) => typeof t === "string" && t.trim())),
    "Invalid tags " + file,
  )
  assert(p.featured === undefined || typeof p.featured === "boolean", file)
  if (["published", "scheduled"].includes(p.status) || only === p.slug)
    competitiveReview(briefs.get(p.slug), p.slug, match[0])
  if (p.ctaLabel !== undefined)
    assert(typeof p.ctaLabel === "string" && p.ctaLabel.trim(), "Invalid CTA label " + file)
  if (!preview && ["draft", "review"].includes(p.status)) continue
  assert(
    /^\d{4}-\d\d-\d\d$/.test(p.publishedAt) &&
      Number.isFinite(Date.parse(p.publishedAt)),
    file,
  )
  if (!preview && Date.parse(p.publishedAt) > Date.now()) continue
  if (p.updatedAt)
    assert(Date.parse(p.updatedAt) >= Date.parse(p.publishedAt), file)
  assert(
    p.slug &&
      file === p.slug + ".md" &&
      slugify(p.slug) === p.slug &&
      !["topic", "feed"].includes(p.slug),
    file,
  )
  assert(
    p.title?.trim() &&
      p.description?.trim() &&
      !titles.has(p.title.toLowerCase()),
    file,
  )
  titles.add(p.title.toLowerCase())
  assert(
    Object.hasOwn(topics, p.category) &&
      Object.hasOwn(offers, p.service) &&
      p.author === "abrar",
    file,
  )
  assert(
    WORK.some((w) => w.slug === p.caseStudy),
    file,
  )
  asset(p.coverImage)
  assert(p.coverAlt?.trim() && match[2].trim(), file)
  const tokens = md.parse(match[2], {})
  const toc = []
  let level = 1
  for (const [i, t] of tokens.entries()) {
    if (t.type === "heading_open") {
      const n = Number(t.tag.slice(1))
      assert(n >= 2 && n <= level + 1, file)
      level = n
      const label = tokens[i + 1].content
      const id = slugify(label) || "section"
      const anchor = id + "-" + (toc.length + 1)
      t.attrSet("id", anchor)
      toc.push({ label, anchor, n })
    }
    for (const c of t.children || []) {
      if (c.type === "image") {
        assert(c.content.trim(), file)
        asset(c.attrGet("src"))
      }
      if (c.type === "link_open") links.push([p.slug, c.attrGet("href")])
    }
  }
  posts.push({
    ...p,
    toc,
    displayDate: displayDate(p.publishedAt, p.language),
    displayUpdated: p.updatedAt && displayDate(p.updatedAt, p.language),
    minutes: Math.ceil(match[2].trim().split(/\s+/).length / 220),
    html: md.renderer.render(tokens, md.options, { language: p.language }),
  })
}
const prefix = (p) => p.language === "de" ? "/de/blog" : "/blog"
const paths = new Set([
  "/",
  "/blog",
  "/work",
  "/shopify-custom-app-development",
  ...WORK.map((w) => "/work/" + w.slug),
  "/de", germanPath("/work"), germanPath("/shopify-custom-app-development"),
  ...WORK.map((w) => projectPath(w.slug)),
  ...posts.flatMap((p) => [prefix(p), prefix(p) + "/" + p.slug, p.language === "de" ? topicPath(p.category) : "/blog/topic/" + p.category]),
])
for (const [slug, href] of links) {
  if (only && slug !== only) continue
  const url = new URL(href, "https://heyabrar.com/blog/" + slug)
  const target = posts.find((p) => prefix(p) + "/" + p.slug === url.pathname)
  if (url.hostname === "heyabrar.com" && target && url.hash)
    assert(
      target.toc.some(
        (h) => h.anchor === decodeURIComponent(url.hash.slice(1)),
      ),
      "Broken anchor " + href,
    )
  if (url.hostname === "heyabrar.com")
    assert(
      paths.has(url.pathname) || fs.existsSync("public" + url.pathname),
      "Broken link " + href,
    )
}
posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
const english = posts.filter(p => p.language !== "de")
const germanPosts = posts.filter(p => p.language === "de")
const blogPairs = {}
function pair(en, de) {
  assert(!blogPairs[en] && !blogPairs[de], "Duplicate translation for " + en)
  blogPairs[en] = de
  blogPairs[de] = en
}
if (germanPosts.length && english.length) pair("/blog", "/de/blog")
for (const p of germanPosts) {
  const original = english.find(q => q.slug === p.translationOf)
  assert(original, "Missing English original for " + p.slug)
  pair("/blog/" + original.slug, "/de/blog/" + p.slug)
}
for (const key of Object.keys(topics)) {
  if ([english, germanPosts].every(list => list.some(p => p.category === key)))
    pair("/blog/topic/" + key, topicPath(key))
}
if (!process.argv.includes("--check"))
  fs.writeFileSync("src/lib/posts.json", JSON.stringify({ preview, posts: english, germanPosts, blogPairs }))
console.log(posts.length, preview ? "preview articles" : "public articles")
