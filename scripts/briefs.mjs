import { createHash } from "node:crypto"
import { parse } from "yaml"
import assert from "node:assert/strict"
import fs from "node:fs"

const directory = "docs/article-briefs"
const profile = ["Mode", "Reader", "Question", "Short answer", "First action", "Comprehension test"]
const review = ["Reader takeaway", "Decision exception", "Usability check"]
const competitive = [
  "Competitor 1", "Competitor 2", "Competitor 3", "Competitor advantage",
  "Reader advantage", "Firsthand evidence", "Unanswered questions", "Offer fit", "Editorial decisions",
]
const modes = ["Founder", "Buyer", "Operator", "Technical"]

export function readBriefs() {
  const briefs = new Map()
  if (!fs.existsSync(directory)) return briefs
  for (const file of fs.readdirSync(directory).filter(name => name.endsWith(".txt"))) {
    const path = directory + "/" + file
    const body = fs.readFileSync(path, "utf8")
    const slug = body.match(/^\/blog\/([a-z0-9-]+)\s*$/m)?.[1]
    assert(slug && !briefs.has(slug), "Missing or duplicate article URL in " + path)
    briefs.set(slug, { path, body })
  }
  return briefs
}

export function createBrief(slug) {
  if (readBriefs().has(slug)) return
  fs.mkdirSync(directory, { recursive: true })
  const fields = names => names.map(name => name + ":").join("\n")
  fs.writeFileSync(directory + "/" + slug + ".txt",
    `HEYABRAR / ${slug}
/blog/${slug}
Read docs/blog-editorial.txt before drafting.

READER PROFILE
${fields(profile)}

COMPETITIVE EDITORIAL REVIEW
${fields(competitive)}
Reviewed revision:

COMPREHENSION REVIEW / complete after reading the rendered article
${fields(review)}
`, { flag: "wx" })
}

function required({ path, body }, field) {
  const value = body.match(new RegExp("^" + field + ":[ \\t]*(.*)$", "m"))?.[1].trim()
  assert(value && !/^(todo|tbd|pending|n\/a|pass|yes|done|ok|-)[.!]?$/i.test(value),
      path + " needs " + field + " (see docs/blog-editorial.txt)")
  return value
}

export function checkBrief(brief, slug, release = false) {
  assert(brief, "Missing reader brief for " + slug + " in " + directory)
  const { path } = brief
  for (const field of release ? [...profile, ...review] : profile) {
    const value = required(brief, field)
    if (field === "Mode") assert(modes.includes(value), path + " needs one of " + modes.join(", "))
  }
}

export function reviewRevision(source) {
  const [, header, body] = source.replaceAll("\r", "").match(/^---\n([\s\S]+?)\n---\n([\s\S]*)$/) || []
  assert(header, "Invalid article front matter")
  const metadata = parse(header)
  for (const key of ["status", "publishedAt", "updatedAt"]) delete metadata[key]
  return createHash("sha256").update(JSON.stringify([metadata, body])).digest("hex")
}

export function competitiveReview(brief, slug, source, record = false) {
  checkBrief(brief, slug, true)
  const hosts = new Set()
  for (const field of competitive) {
    const value = required(brief, field)
    if (/^Competitor [123]$/.test(field)) {
      const match = value.match(/^(https?:\/\/\S+)\s+(.+)/)
      assert(match && URL.canParse(match[1]), field + " needs a URL and observation")
      hosts.add(new URL(match[1]).hostname.replace(/^www\./, ""))
    }
  }
  assert(hosts.size === 3, "Compare three different publishers")
  const revision = reviewRevision(source)
  const marker = /^Reviewed revision:.*$/m
  assert(marker.test(brief.body), "Missing Reviewed revision field in " + brief.path)
  if (record) {
    fs.writeFileSync(brief.path, brief.body.replace(marker, "Reviewed revision: " + revision))
  } else {
    assert(brief.body.match(marker)[0].trim() === "Reviewed revision: " + revision,
      slug + ": competitive review missing or stale. Revisit both reviews, then run npm run blog:review -- " + slug)
  }
}
