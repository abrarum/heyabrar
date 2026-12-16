import { createHash } from "node:crypto"
import { parse } from "yaml"
import assert from "node:assert/strict"
import fs from "node:fs"

const directory = "docs/article-briefs"
const profile = ["Mode", "Reader", "Question", "Short answer", "First action", "Comprehension test"]
const storytelling = ["Story plan", "Engagement review"]
const review = [
  "Reader takeaway", "Decision exception", "Usability check",
  "Zero-context reader", "Knowledge sequencing", "Illustration comprehension",
]
const independent = ["Fresh reader findings", "Reader review resolution", "Fresh reader status", "Fresh reader revision"]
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
  const fields = names => names.map(name => name + ":").join("\n")
  const existing = readBriefs().get(slug)
  if (existing) {
    // Weekly research may have prepared a numbered brief before the writing run.
    if (/^Reviewed revision:[ \t]*\S/m.test(existing.body)) return
    const missing = storytelling.filter(name => !existing.body.match(new RegExp("^" + name + ":", "m")))
    if (missing.length) fs.appendFileSync(existing.path, "\n\n" + fields(missing) + "\n")
    return
  }
  fs.mkdirSync(directory, { recursive: true })
  fs.writeFileSync(directory + "/" + slug + ".txt",
    `HEYABRAR / ${slug}
/blog/${slug}
Read docs/blog-editorial.txt before drafting.

READER PROFILE
${fields(profile)}

TITLE PROMISE
Coverage plan:
Coverage review:
Coverage status:

STORYTELLING
${fields(storytelling)}

COMPETITIVE EDITORIAL REVIEW
${fields(competitive)}
Reviewed revision:

COMPREHENSION REVIEW / complete after reading the rendered article
${fields(review)}

INDEPENDENT FRESH-READER REVIEW
${fields(independent)}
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

// A replacement image or worksheet can change what the reader sees without changing Markdown.
export function readerRevision(source) {
  const hash = createHash("sha256").update(reviewRevision(source))
  const { coverImage } = parse(source.split(/^---\s*$/m)[1])
  const assets = new Set([coverImage])
  for (const match of source.matchAll(/(?:^|\]\()(\/[\w./-]+\.(?:svg|png|webp|jpe?g|avif|txt|pdf|csv|xlsx|zip))(?=[\s)])/gmi))
    assets.add(match[1])
  for (const asset of assets) {
    assert(/^\/[\w./-]+$/.test(asset) && !asset.includes(".."), "Invalid reader asset")
    hash.update(createHash("sha256").update(fs.readFileSync("public" + asset)).digest())
  }
  return hash.digest("hex")
}

export function competitiveReview(brief, slug, source, record = false) {
  checkBrief(brief, slug, true)
  const revision = reviewRevision(source)
  // Preserve only the exact published editions reviewed before the coverage check.
  const legacy = !record && /^status: published$/m.test(source)
    && brief.body.includes("Pre-coverage revision: " + revision)
    && !/^Coverage (plan|review|status):/m.test(brief.body)
  if (!legacy) {
    required(brief, "Coverage plan")
    required(brief, "Coverage review")
    assert(required(brief, "Coverage status") === "clear", slug + ": unresolved title coverage. See Coverage review in " + brief.path)
  }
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
  const [, , status, fingerprint] = independent.map(field => required(brief, field))
  assert(status === "clear", slug + ": unresolved independent reader review")
  assert(fingerprint === readerRevision(source),
    slug + ": fresh reader review missing or stale. Repeat with a new reader before recording review.")
  const marker = /^Reviewed revision:.*$/m
  const saved = brief.body.match(marker)?.[0].trim()
  assert(saved, "Missing Reviewed revision field in " + brief.path)
  // Unchanged editions reviewed before storytelling keep their original record.
  // Version only the review stamp so reader fingerprints and translation approvals stay stable.
  if (!record && saved === "Reviewed revision: " + revision && !/^(Story plan|Engagement review):/m.test(brief.body)) return
  for (const field of storytelling) required(brief, field)
  const stamp = "Reviewed revision: v2:" + revision
  if (record) {
    let body = brief.body.replace(marker, stamp)
    const approved = body.match(approvalLine)?.[0]
    if (approved) {
      const reviewed = approved.replace("German translation source:", "Reviewed English source:")
      body = /^Reviewed English source:.*$/m.test(body)
        ? body.replace(/^Reviewed English source:.*$/m, reviewed)
        : body.trimEnd() + "\n" + reviewed + "\n"
    }
    fs.writeFileSync(brief.path, body)
  } else {
    assert(saved === stamp,
      slug + ": competitive review missing or stale. Revisit both reviews, then run npm run blog:review -- " + slug)
  }
}

const approvalLine = /^German translation source:.*$/m
function translationSource(slug, source) {
  return "German translation source: " + slug + " " + reviewRevision(source)
}

export function recordTranslationApproval(slug, source, target) {
  createBrief(target)
  const brief = readBriefs().get(target)
  const line = translationSource(slug, source)
  const previous = brief.body.match(approvalLine)?.[0]
  if (previous === line) return
  assert(!previous || previous.startsWith("German translation source: " + slug + " "),
    "German brief already belongs to another English article")
  const body = previous
    ? brief.body.replace(approvalLine, line)
    : brief.body.trimEnd() + "\n\n" + line + "\n"
  fs.writeFileSync(brief.path, body)
}

export function checkTranslationApproval(meta, brief, requireReview = false) {
  if (meta.language !== "de") return
  const slug = meta.translationOf
  assert(typeof slug === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug), "Invalid translationOf")
  const source = fs.readFileSync("content/blog/" + slug + ".md", "utf8")
  const expected = translationSource(slug, source)
  assert(brief?.body.match(approvalLine)?.[0] === expected,
    meta.slug + ": missing or stale English approval. Review the English version and obtain translation approval first.")
  if (requireReview)
    assert(brief.body.match(/^Reviewed English source:.*$/m)?.[0] === expected.replace("German translation source:", "Reviewed English source:"),
      "Repeat the German review for the newly approved English revision")
}
