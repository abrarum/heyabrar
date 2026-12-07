import { createBrief, readBriefs, competitiveReview } from "./briefs.mjs"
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
  assert(["check", "review", "publish"].includes(action))
  const original = fs.readFileSync(file, "utf8")
  const meta = parse(original.split(/^---\s*$/m)[1])
  assert(meta.slug === slug)
  const check = (...args) =>
    execFileSync(process.execPath, ["scripts/blog.mjs", "--check", ...args], {
      stdio: "inherit",
    })
  if (action === "review") competitiveReview(readBriefs().get(slug), slug, original, true)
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
