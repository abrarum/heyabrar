import { readerRevision, reviewRevision } from "../scripts/briefs.mjs"
import test from "node:test"
import assert from "node:assert/strict"
import fs from "node:fs"
import os from "node:os"
import path from "node:path"
import { spawnSync } from "node:child_process"

test("publication gates, duplicate titles, and broken internal links", (t) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "hey-blog-"))
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }))
  fs.mkdirSync(path.join(cwd, "src/lib"), { recursive: true })
  fs.mkdirSync(path.join(cwd, "content/blog"), { recursive: true })
  fs.writeFileSync(path.join(cwd, "content/blog/example.md"), "status: draft")
  fs.symlinkSync(path.resolve("public"), path.join(cwd, "public"))
  const run = () =>
    spawnSync(process.execPath, [path.resolve("scripts/blog.mjs")], {
      cwd,
      encoding: "utf8",
    })
  const sample = fs.readFileSync("content/blog/first-draft.md", "utf8")
  fs.mkdirSync(path.join(cwd, "docs/article-briefs"), { recursive: true })
  const write = (slug, status, date, title = slug, extra = "") => {
    fs.writeFileSync(
      path.join(cwd, "content/blog/" + slug + ".md"),
      sample
        .replace(/^slug:.*/m, "slug: " + slug)
        .replace(/^title:.*/m, "title: " + title)
        .replace(/^status:.*/m, "status: " + status)
        .replace(/^publishedAt:.*/m, "publishedAt: " + date) + extra,
    )
    const source = fs.readFileSync(path.join(cwd, "content/blog", slug + ".md"), "utf8")
    fs.writeFileSync(path.join(cwd, "docs/article-briefs", slug + ".txt"), reviewed(slug, source) + "v2:" + reviewRevision(source))
  }
  write("example", "published", "2020-01-01")
  write("later", "scheduled", "2099-01-01")
  write("waiting", "review", "2020-01-01")
  write("draft", "draft", "2020-01-01")
  write("due", "scheduled", "2021-01-01")
  const result = run()
  assert.equal(result.status, 0, result.stderr)
  assert.deepEqual(
    JSON.parse(fs.readFileSync(path.join(cwd, "src/lib/posts.json"))).posts.map(
      (p) => p.slug,
    ),
    ["due", "example"],
  )
  const translated = "Beispiel\nlanguage: de\ntranslationOf: example"
  const output = () => JSON.parse(fs.readFileSync(path.join(cwd, "src/lib/posts.json")))
  write("beispiel", "draft", "2020-01-01", translated)
  assert.equal(run().status, 0)
  assert.deepEqual(output().germanPosts, [])
  assert.deepEqual(output().blogPairs, {})
  write("beispiel", "published", "2020-01-01", translated)
  const bilingual = run()
  assert.equal(bilingual.status, 0, bilingual.stderr)
  const { posts, germanPosts, blogPairs } = output()
  assert.deepEqual(posts.map(p => p.slug), ["due", "example"])
  assert.deepEqual(germanPosts.map(p => p.slug), ["beispiel"])
  assert.equal(germanPosts[0].displayDate, "1. Januar 2020")
  assert.equal(posts[0].displayDate, "2021-01-01")
  assert.equal(blogPairs["/blog/example"], "/de/blog/beispiel")
  assert.equal(blogPairs["/de/blog/beispiel"], "/blog/example")
  assert.equal(blogPairs["/blog/due"], undefined)
  write("duplicate", "published", "2020-01-01", "example")
  assert.notEqual(run().status, 0)
  write(
    "duplicate",
    "published",
    "2020-01-01",
    "unique",
    "\n[Missing](/blog/later)",
  )
  assert.match(run().stderr, /Broken link/)
  write("duplicate", "published", "2025-02-30", "unique")
  assert.match(run().stderr, /Invalid date/)
  write(
    "duplicate",
    "published",
    "2020-01-01",
    "unique",
    "\n[Missing](#missing)",
  )
  assert.match(run().stderr, /Broken anchor/)
  write("duplicate", "published", "2020-01-01", "unique\ntags: 7")
  assert.match(run().stderr, /Invalid tags/)
})

function reviewed(slug, source) {
  return `/blog/${slug}
Mode: Founder
Reader: Founder comparing quotes
Question: Can I keep my app?
Short answer: Compare the repair cost first.
First action: Ask for a demo.
Comprehension test: What evidence would justify replacing the app?
Coverage plan: Compare repair with replacing the app and identify what evidence changes the decision.
Coverage review: The reader expected both options. The opening explains the choice and the closing gives the exception even without the example.
Coverage status: clear
Story plan: A founder assumes a broken form needs a rebuild. Show a failed booking, ask which fix prevents it and compare repair quotes.
Engagement review: The reader wanted to know why the quote grew and skimmed the second breakdown. Kept the migration cost and cut the repeated total.
Reader takeaway: Ask to see the failure before paying for a rebuild.
Decision exception: Replacing it may cost less when every feature needs changes.
Usability check: The comparison shows which quote includes migration.
Zero-context reader: A founder needs to decide if a broken booking form warrants replacing the app.
Knowledge sequencing: The reader sees the failed booking before comparing repair options.
Illustration comprehension: The cover separates local repairs from whole-app problems at mobile size.
Competitor 1: https://one.example/guide Explains repairs
Competitor 2: https://two.example/guide Covers price
Competitor 3: https://three.example/guide Compares risks
Competitor advantage: Compares more cases
Reader advantage: Test a quote directly
Firsthand evidence: A verified migration
Unanswered questions: Pricing varies
Offer fit: Review a quote
Editorial decisions: Added an example
Fresh reader findings: The reader understood the quote but asked who would test the repair.
Reader review resolution: Clarified ownership and a new reader could follow the example.
Fresh reader status: clear
Fresh reader revision: ${source ? readerRevision(source) : ""}
Reviewed revision: `
}

test("a planned brief survives drafting and incomplete reviews block release", (t) => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "hey-review-"))
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }))
  for (const dir of ["public", "scripts"]) fs.symlinkSync(path.resolve(dir), path.join(cwd, dir))
  fs.mkdirSync(path.join(cwd, "content/blog"), { recursive: true })
  const run = (script, ...args) =>
    spawnSync(process.execPath, ["scripts/" + script + ".mjs", ...args], { cwd, encoding: "utf8" })
  const slug = "first-draft"
  const file = path.join(cwd, "content/blog", slug + ".md")
  const brief = path.join(cwd, "docs/article-briefs", slug + ".txt")
  const planned = path.join(cwd, "docs/article-briefs/01-first-draft.txt")
  assert.equal(run("article", "new", slug).status, 0)
  const template = fs.readFileSync(brief, "utf8")
  assert.match(template, /Comprehension test:/)
  const fields = ["Coverage plan", "Coverage review", "Coverage status", "Story plan", "Engagement review",
    "Zero-context reader", "Knowledge sequencing", "Illustration comprehension",
    "Fresh reader findings", "Reader review resolution", "Fresh reader status", "Fresh reader revision"]
  for (const field of fields)
    assert.ok(template.includes(field + ":"))
  assert.match(run("blog", "--preview", "--check").stderr, /needs Mode/)
  fs.renameSync(brief, planned)
  fs.unlinkSync(file)
  const pending = reviewed(slug).replace(/^Usability check:.*/m, "Usability check:")
  fs.writeFileSync(planned, pending)
  assert.equal(run("article", "new", slug).status, 0)
  assert.equal(fs.existsSync(brief), false)
  assert.equal(fs.readFileSync(planned, "utf8"), pending)
  // Older weekly briefs may already contain research or even a story plan.
  fs.unlinkSync(file)
  const existingPlan = pending.replace(/^Engagement review:.*\n/m, "")
  fs.writeFileSync(planned, existingPlan)
  assert.equal(run("article", "new", slug).status, 0)
  const upgraded = fs.readFileSync(planned, "utf8")
  assert.ok(upgraded.startsWith(existingPlan))
  assert.equal(upgraded.match(/^Story plan:/gm).length, 1)
  assert.equal(upgraded.match(/^Engagement review:$/gm).length, 1)
  assert.equal(fs.existsSync(brief), false)
  const sample = fs.readFileSync("content/blog/first-draft.md", "utf8")
  fs.writeFileSync(file, sample.replace("status: draft", "status: publish"))
  assert.match(run("blog", "--check").stderr, /Invalid status/)
  fs.writeFileSync(file, sample.replace("status: draft", "status: scheduled"))
  assert.match(run("blog", "--check").stderr, /needs Usability check/)
  const review = sample.replace("status: draft", "status: review")
  fs.writeFileSync(file, review)
  const publish = () => run("article", "publish", slug, "--approve")
  assert.match(publish().stderr, /needs Usability check/)
  assert.equal(fs.readFileSync(file, "utf8"), review)
  const record = () => run("article", "review", slug)
  for (const field of fields) {
    assert.ok(pending.includes(field))
    fs.writeFileSync(planned, reviewed(slug, review).replace(new RegExp("^" + field + ":.*", "m"), field + ": pending"))
    assert.match(record().stderr, new RegExp("needs " + field))
    assert.match(publish().stderr, new RegExp("needs " + field))
  }
  fs.writeFileSync(planned, reviewed(slug, review).replace("Coverage status: clear", "Coverage status: blocked"))
  assert.match(record().stderr, /unresolved title coverage/)
  assert.match(publish().stderr, /unresolved title coverage/)
  assert.match(run("article", "approve-translation", slug, "de-test", "--approve-translation").stderr, /unresolved title coverage/)
  fs.writeFileSync(planned, reviewed(slug).replace("three.example", "one.example"))
  assert.match(record().stderr, /different publishers/)
  fs.writeFileSync(planned, reviewed(slug).replace("Added an example", "pending"))
  assert.match(record().stderr, /needs Editorial decisions/)
  fs.writeFileSync(planned, reviewed(slug, review).replace("Fresh reader status: clear", "Fresh reader status: blocked"))
  assert.match(record().stderr, /unresolved independent/)
  assert.match(publish().stderr, /unresolved independent/)
  const withoutStory = body => body.replace(/^(Story plan|Engagement review):.*\n/gm, "")
  const legacy = withoutStory(reviewed(slug, review)) + reviewRevision(review)
  fs.writeFileSync(planned, legacy)
  assert.equal(run("article", "check", slug).status, 0)
  assert.match(record().stderr, /needs Story plan/)
  assert.equal(fs.readFileSync(planned, "utf8"), legacy)
  fs.writeFileSync(file, review + "\nChanged after review.")
  assert.match(run("article", "check", slug).stderr, /missing or stale/)
  fs.writeFileSync(file, review)
  fs.writeFileSync(planned, reviewed(slug, review))
  assert.match(publish().stderr, /missing or stale/)
  assert.equal(record().status, 0)
  const recorded = fs.readFileSync(planned, "utf8")
  fs.writeFileSync(planned, withoutStory(recorded))
  assert.match(publish().stderr, /needs Story plan/)
  fs.writeFileSync(planned, recorded.replace(/^Engagement review:.*/m, "Engagement review: pending"))
  assert.match(run("article", "approve-translation", slug, "de-test", "--approve-translation").stderr, /needs Engagement review/)
  fs.writeFileSync(planned, recorded)
  fs.writeFileSync(file, review + "\nA new claim.")
  assert.match(run("article", "check", slug).stderr, /missing or stale/)
  assert.match(publish().stderr, /missing or stale/)
  assert.match(record().stderr, /fresh reader review missing or stale/)
  const edited = fs.readFileSync(file, "utf8")
  assert.equal(run("article", "reader-revision", slug).stdout.trim(), "Fresh reader revision: " + readerRevision(edited))
  fs.writeFileSync(planned, reviewed(slug, edited))
  assert.equal(record().status, 0)
  const result = publish()
  assert.equal(result.status, 0, result.stderr)
  assert.match(fs.readFileSync(file, "utf8"), /status: published/)
})

test("German work requires approval for the reviewed English revision and never releases either edition", t => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "hey-translation-"))
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }))
  for (const dir of ["public", "scripts"]) fs.symlinkSync(path.resolve(dir), path.join(cwd, dir))
  const run = (...args) => spawnSync(process.execPath, ["scripts/article.mjs", ...args], { cwd, encoding: "utf8" })
  const ok = (...args) => {
    const result = run(...args)
    assert.equal(result.status, 0, result.stderr)
  }
  const en = "first-draft", de = "erster-entwurf"
  const file = key => path.join(cwd, "content/blog", key + ".md")
  const brief = key => path.join(cwd, "docs/article-briefs", key + ".txt")
  fs.mkdirSync(path.dirname(file(en)), { recursive: true })
  fs.mkdirSync(path.dirname(brief(en)), { recursive: true })
  const sample = fs.readFileSync("content/blog/first-draft.md", "utf8")
  const english = sample.replace("status: draft", "status: review")
  fs.writeFileSync(file(en), sample)
  fs.writeFileSync(brief(en), reviewed(en, english))
  const approve = ["approve-translation", en, de, "--approve-translation"]
  assert.match(run(...approve).stderr, /reviewed English/)
  fs.writeFileSync(file(en), english)
  assert.match(run(...approve).stderr, /missing or stale/)
  ok("review", en)
  assert.match(run("approve-translation", en, de, "--approve").stderr, /explicit --approve-translation/)
  assert.equal(fs.existsSync(brief(de)), false)
  ok(...approve)
  assert.equal(fs.existsSync(file(de)), false)
  assert.match(fs.readFileSync(brief(de), "utf8"), /^Story plan:\nEngagement review:$/m)
  const source = fs.readFileSync(brief(de), "utf8").match(/^German translation source:.*$/m)[0]
  const german = english.replace(/^title:.*/m, "title: Ein Beispiel").replace("slug: " + en,
    "slug: " + de + "\nlanguage: de\ntranslationOf: " + en)
  fs.writeFileSync(file(de), german)
  fs.writeFileSync(brief(de), reviewed(de, german) + "\n" + source + "\n")
  const germanBrief = fs.readFileSync(brief(de), "utf8")
  fs.writeFileSync(brief(de), germanBrief.replace(/^Engagement review:.*/m, "Engagement review:"))
  assert.match(run("review", de).stderr, /needs Engagement review/)
  fs.writeFileSync(brief(de), germanBrief.replace("Fresh reader status: clear", "Fresh reader status: blocked"))
  assert.match(run("review", de).stderr, /unresolved independent/)
  fs.writeFileSync(brief(de), germanBrief)
  ok("review", de)
  ok("check", de)
  assert.match(run("publish", de, "--approve-translation").stderr, /explicit --approve/)
  assert.equal(fs.readFileSync(file(en), "utf8"), english)
  fs.writeFileSync(file(en), english + "\nUpdated example.")
  assert.match(run("review", de).stderr, /stale English approval/)
  assert.match(run("publish", de, "--approve").stderr, /stale English approval/)
  assert.match(run("review", en).stderr, /fresh reader review missing or stale/)
  fs.writeFileSync(brief(en), reviewed(en, fs.readFileSync(file(en), "utf8")))
  ok("review", en)
  ok(...approve)
  assert.match(run("check", de).stderr, /Repeat the German review/)
  ok("review", de)
  ok("check", de)
  assert.equal(fs.readFileSync(file(de), "utf8"), german)
  assert.match(run("publish", de, "--approve").stderr, /Missing English original/)
  ok("publish", en, "--approve")
  ok("publish", de, "--approve")
})

test("a reader review covers the rendered assets and survives publication metadata changes", t => {
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "hey-reader-assets-"))
  t.after(() => fs.rmSync(cwd, { recursive: true, force: true }))
  fs.mkdirSync(path.join(cwd, "public"))
  const files = ["cover.svg", "figure.svg", "sheet.xlsx", "results.txt"]
  for (const file of files) fs.writeFileSync(path.join(cwd, "public", file), file)
  const source = `---
coverImage: /cover.svg
status: review
publishedAt: 2026-01-01
---
~~~diagram
/figure.svg
One shelf with two measurements
~~~
~~~resource
Review sheet
/sheet.xlsx | Excel
~~~
[Read the replies](/results.txt)
`
  const script = path.resolve("scripts/briefs.mjs")
  const fingerprint = input => {
    const result = spawnSync(process.execPath, ["--input-type=module", "-e",
      'import {readerRevision} from ' + JSON.stringify(script) + '; console.log(readerRevision(process.argv[1]))', "--", input],
      { cwd, encoding: "utf8" })
    assert.equal(result.status, 0, result.stderr)
    return result.stdout.trim()
  }
  const original = fingerprint(source)
  assert.equal(fingerprint(source.replace("review", "published").replace("01-01", "02-02")), original)
  for (const file of files) {
    const target = path.join(cwd, "public", file)
    fs.writeFileSync(target, "new bytes")
    assert.notEqual(fingerprint(source), original, file)
    fs.writeFileSync(target, file)
  }
})
