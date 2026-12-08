import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"
import { WORK } from "../src/lib/work.js"
import { SERVICES } from "../src/lib/services.js"

const de = JSON.parse(readFileSync(new URL("../src/locales/de.json", import.meta.url), "utf8"))

test("each project has distinct English and German search metadata", () => {
  for (const key of ["title", "description"]) {
    const seen = new Set()
    for (const { slug, seo } of WORK) {
      for (const text of [seo[key], de[seo[key]]]) {
        assert.ok(text?.trim(), slug + " needs a localized " + key)
        assert.ok(!seen.has(text), "Duplicate " + key + " on " + slug)
        seen.add(text)
      }
    }
  }
})

test("homepage service resources have translated labels and published destinations", () => {
  for (const { resource } of SERVICES) {
    assert.ok(de[resource.label], resource.label)
    if (!resource.href.startsWith("/blog/")) continue
    const slug = resource.href.slice("/blog/".length)
    const article = readFileSync(new URL("../content/blog/" + slug + ".md", import.meta.url), "utf8")
    assert.match(article.split("---")[1], /^status: ['"]?published['"]?\s*$/m, slug)
  }
})
