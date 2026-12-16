import assert from "node:assert/strict"
import test from "node:test"
import { entrySource, observeView, recordView } from "../src/lib/upworkViews.mjs"
import { getWorkBySlug, WORK } from "../src/lib/work.js"

const origin = "https://heyabrar.com"
const slug = WORK[0].slug
const headers = { origin, "x-case-study": slug, "x-view-source": "upwork" }

test("distinguishes Upwork referrals from other visits without storing the URL", () => {
  for (const [referrer, source] of [
    ["https://www.upwork.com/messages/123?secret=1", "upwork"],
    ["https://upwork.com/", "upwork"],
    ["https://notupwork.com", "other"],
    ["https://upwork.com.example.org/", "other"],
    ["", "unknown"], ["invalid", "unknown"], [origin + "/upwork", "internal"],
  ]) assert.equal(entrySource(referrer, origin, "navigate"), source)
  for (const kind of ["reload", "back_forward"]) {
    assert.equal(entrySource("https://upwork.com", origin, kind), "internal")
  }
})

test("the only analytics dimensions are a known study and a fixed source category", () => {
  const saved = []
  const record = (extra) => recordView(new Headers({ ...headers, ...extra }), getWorkBySlug, {
    writeDataPoint(point) { saved.push(point) },
  })
  for (const extra of [
    { origin: "https://elsewhere.test" }, { "sec-fetch-site": "cross-site" },
    { "x-case-study": "unknown-study" }, { "x-view-source": "client@example.com" },
    { "sec-gpc": "1" }, { dnt: "1" },
  ]) assert.equal(record(extra), false)
  assert.equal(record({ referer: "https://upwork.com/personal", cookie: "private=1",
    "cf-connecting-ip": "192.0.2.1", "user-agent": "test" }), true)
  assert.deepEqual(saved, [{ indexes: [slug], blobs: [slug, "upwork"] }])
})

test("only visible pages count once, respecting privacy choices and navigation away", (t) => {
  const doc = new EventTarget()
  const nav = {}
  const requests = []
  for (const [key, value] of Object.entries({
    document: doc, navigator: nav, location: new URL(origin),
    fetch: async (...args) => { requests.push(args) },
  })) {
    const before = Object.getOwnPropertyDescriptor(globalThis, key)
    Object.defineProperty(globalThis, key, { configurable: true, value })
    t.after(() => {
      if (before) Object.defineProperty(globalThis, key, before)
      else delete globalThis[key]
    })
  }
  t.mock.timers.enable({ apis: ["setTimeout"] })
  const show = (state) => {
    doc.visibilityState = state
    doc.dispatchEvent(new Event("visibilitychange"))
  }
  show("hidden")
  const stop = observeView(slug, "upwork")
  t.mock.timers.tick(2000)
  show("visible")
  t.mock.timers.tick(900)
  show("hidden")
  t.mock.timers.tick(2000)
  assert.equal(requests.length, 0)
  show("visible")
  t.mock.timers.tick(1000)
  show("hidden")
  show("visible")
  t.mock.timers.tick(1000)
  stop()
  const leave = observeView(slug, "internal")
  leave()
  nav.doNotTrack = "1"
  assert.equal(observeView(slug, "internal"), undefined)
  nav.doNotTrack = "0"
  nav.globalPrivacyControl = true
  assert.equal(observeView(slug, "internal"), undefined)
  t.mock.timers.tick(1000)
  assert.equal(requests.length, 1)
  const [url, options] = requests[0]
  assert.equal(url, "/api/upwork-view")
  assert.equal(options.credentials, "omit")
  assert.equal(options.referrerPolicy, "no-referrer")
  assert.deepEqual(options.headers, { "X-Case-Study": slug, "X-View-Source": "upwork" })
})
