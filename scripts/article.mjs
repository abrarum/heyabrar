import { createBrief, readBriefs, competitiveReview, readerRevision, recordTranslationApproval, checkTranslationApproval } from "./briefs.mjs"
import fs from "node:fs"
import assert from "node:assert/strict"
import { parse } from "yaml"
import { execFileSync } from "node:child_process"
const [, , action, slug] = process.argv
assert(
  /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug || ""),
  "Supply a lowercase hyphenated slug",
)
const file = "content/blog/" + slug + ".md"
const today = new Date().toISOString().slice(0, 10)
if (action === "new") {
  assert(!fs.existsSync(file), "Article already exists")
  createBrief(slug)
  fs.writeFileSync(
    file,
    `---
title: "Draft for ${slug}"
slug: ${slug}
description: Replace this summary before review.
category: ai-product-development
service: ai-product-development
caseStudy: mintfit-ai-coaching
author: abrar
status: draft
publishedAt: ${today}
coverImage: /work-media/mintfit/02-program-builder.jpg
coverAlt: MintFit program builder
tags: []
---
Write the introduction here.

## First decision

Describe the evidence.
`,
    { flag: "wx" },
  )
} else {
  assert(["check", "review", "reader-revision", "publish", "approve-translation"].includes(action))
  const original = fs.readFileSync(file, "utf8")
  const meta = parse(original.split(/^---\s*$/m)[1])
  assert(meta.slug === slug)
  const check = (...args) =>
    execFileSync(process.execPath, ["scripts/blog.mjs", "--check", ...args], {
      stdio: "inherit",
    })
  const brief = readBriefs().get(slug)
  checkTranslationApproval(meta, brief)
  if (action === "reader-revision") {
    console.log("Fresh reader revision: " + readerRevision(original))
    process.exit(0)
  }
  if (action === "approve-translation") {
    const target = process.argv[4]
    assert(process.argv.includes("--approve-translation"), "Requires explicit --approve-translation")
    assert(typeof target === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(target)
      && ![slug, "topic", "feed", "page"].includes(target), "Supply a distinct German slug")
    assert((!meta.language || meta.language === "en") && !meta.translationOf
      && ["review", "published"].includes(meta.status), "Requires a reviewed English article")
    check("--preview", "--only", slug)
    for (const name of fs.readdirSync("content/blog").filter(n => n.endsWith(".md"))) {
      const post = parse(fs.readFileSync("content/blog/" + name, "utf8").split(/^---\s*$/m)[1])
      if (post.slug === target)
        assert(post.language === "de" && post.translationOf === slug, "German slug already in use")
      if (post.language === "de" && post.translationOf === slug)
        assert(post.slug === target, "Reuse existing German slug " + post.slug)
    }
    recordTranslationApproval(slug, original, target)
    console.log("Continue now with docs/blog-localization.txt for " + target + ". Publication remains manual.")
  }
  else if (action === "review") competitiveReview(brief, slug, original, true)
  else if (action === "check") check("--preview", "--only", slug)
  else {
    assert(
      meta.status === "review" && process.argv.includes("--approve"),
      "Requires review status and explicit --approve",
    )
    assert(
      !original.includes("Replace this summary before review.") &&
        !original.includes("Write the introduction here."),
      "Complete the template",
    )
    const next = original
      .replace(/^status: *review *$/m, "status: published")
      .replace(/^publishedAt:.*$/m, "publishedAt: " + today)
    assert(parse(next.split(/^---\s*$/m)[1]).status === "published")
    check("--promote", slug)
    fs.writeFileSync(file, next)
  }
}
console.log(action, file)
