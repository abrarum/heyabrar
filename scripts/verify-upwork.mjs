// Run after the production build to check the actual HTML and server component payloads.
import { readFileSync } from "node:fs"
import assert from "node:assert/strict"
import { WORK } from "../src/lib/work.js"
import { projectPath as germanProjectPath } from "../src/lib/german-routes.mjs"
import { profileUrl } from "../src/lib/upwork.mjs"

const built = path => readFileSync(".next/server/app" + path, "utf8")
const paths = WORK.map(({ slug }) => "/upwork/" + slug)
const allowed = new Set(["/upwork", ...paths, profileUrl])
const index = built("/upwork.html")
assert.doesNotMatch(built("/sitemap.xml.body"), /\/upwork\b/)
for (const path of allowed) {
  if (path === profileUrl) continue
  const html = built(path + ".html")
  const payload = built(path + ".rsc")
  assert.match(html, /name="robots" content="noindex, nofollow"/)
  assert.doesNotMatch(html + payload, /mailto:|tel:|#contact|@heyabrar\.com|\+49 176|\+1 650|cal\.com\/|googletagmanager|hreflang=/i, path)
  for (const [, href] of html.matchAll(/<a\b[^>]+\bhref="([^"]+)"/g)) {
    assert.ok(allowed.has(href), path + " links to " + href)
  }
  assert.ok(html.includes(profileUrl))
}

for (const [i, { slug }] of WORK.entries()) {
  const page = built(paths[i] + ".html")
  assert.ok(index.includes('href="' + paths[i] + '"'))
  assert.ok(page.includes('href="' + paths[(i + 1) % paths.length] + '"'))
  const ordinary = built("/work/" + slug + ".html")
  const german = built(germanProjectPath(slug) + ".html")
  for (const publicPage of [ordinary, german]) {
    assert.match(publicPage, /mailto:info@heyabrar\.com/)
    assert.doesNotMatch(publicPage, /href="\/upwork/)
    assert.match(publicPage, /hreflang=/i)
  }
  const screenshotPaths = markup => [...markup.matchAll(/src="(\/work-media\/[^"]+)"/g)].map(m => m[1])
  assert.deepEqual(screenshotPaths(page), screenshotPaths(ordinary))
}
console.log("Verified " + paths.length + " Upwork studies and their public English and German counterparts.")
