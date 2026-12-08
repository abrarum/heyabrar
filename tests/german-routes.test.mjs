import test from "node:test"
import assert from "node:assert/strict"
import { WORK } from "../src/lib/work.js"
import { topics, offers } from "../src/lib/topics.mjs"
import { germanPath, englishPath, projectKey, projectSlug, projectPath, topicKey, topicSlug, topicPath, redirects } from "../src/lib/german-routes.mjs"

test("all German project and topic URLs round-trip to their original content keys", () => {
  for (const { slug } of WORK) {
    assert.equal(projectKey(projectSlug(slug)), slug)
    assert.equal(germanPath("/work/" + slug), projectPath(slug))
    assert.equal(englishPath(projectPath(slug)), "/work/" + slug)
  }
  for (const key of Object.keys(topics)) {
    assert.equal(topicKey(topicSlug(key)), key)
    assert.equal(englishPath(topicPath(key)), "/blog/topic/" + key)
  }
  assert.equal(projectKey("adac-rag-semantic-search"), undefined)
  assert.equal(topicKey("ai-architecture"), undefined)
})

test("legacy German addresses redirect permanently to unique final destinations", () => {
  const sources = new Set(redirects.map(r => r.source))
  assert.equal(sources.size, redirects.length)
  assert.equal(new Set(redirects.map(r => r.destination)).size, redirects.length)
  for (const { source, destination, statusCode } of redirects) {
    assert.equal(statusCode, 301)
    assert.equal(sources.has(destination), false)
    assert.equal(englishPath(destination), source.slice(3))
  }
  for (const path of ["/work", "/shopify-custom-app-development", "/blog/topic/ai-architecture",
    ...WORK.map(w => "/work/" + w.slug)])
    assert.ok(sources.has("/de" + path), path)
})

test("the RAG article and ADAC case study link to the same bilingual service", () => {
  const [service] = offers.rag
  assert.equal(service, "/rag-consulting")
  assert.equal(germanPath(service), "/de/rag-beratung")
  assert.equal(englishPath("/de/rag-beratung"), service)
  const adac = WORK.find(project => project.slug === "adac-rag-semantic-search")
  assert.equal(adac.cta.href, service)
  assert.equal(adac.platform.href, service)
})
