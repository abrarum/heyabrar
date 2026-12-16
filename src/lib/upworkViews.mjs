// Only categorical values leave the page. Never send the referring URL or a query string.
const sources = ["upwork", "unknown", "internal", "other"]

export function entrySource(referrer, origin, navigationType) {
  if (navigationType === "reload" || navigationType === "back_forward") return "internal"
  if (!referrer) return "unknown"
  try {
    const url = new URL(referrer)
    if (url.origin === origin) return "internal"
    if (url.hostname === "upwork.com" || url.hostname.endsWith(".upwork.com")) return "upwork"
    return "other"
  } catch {
    return "unknown"
  }
}

export function observeView(slug, source) {
  if (location.hostname !== "heyabrar.com" || navigator.doNotTrack === "1" ||
      navigator.globalPrivacyControl) return

  let timer
  let counted = false
  function schedule() {
    clearTimeout(timer)
    if (document.visibilityState !== "visible" || counted) return
    timer = setTimeout(() => {
      counted = true
      fetch("/api/upwork-view", {
        method: "POST",
        credentials: "omit",
        referrerPolicy: "no-referrer",
        redirect: "error",
        headers: { "X-Case-Study": slug, "X-View-Source": source },
      }).catch(() => {}) // A blocked counter must never interrupt the page.
    }, 1000)
  }

  schedule()
  document.addEventListener("visibilitychange", schedule)
  return () => {
    clearTimeout(timer)
    document.removeEventListener("visibilitychange", schedule)
  }
}

export function recordView(headers, lookup, dataset) {
  const slug = headers.get("x-case-study")
  const source = headers.get("x-view-source")
  if (headers.get("origin") !== "https://heyabrar.com" ||
      headers.get("sec-fetch-site") === "cross-site" ||
      headers.get("dnt") === "1" || headers.get("sec-gpc") === "1" ||
      !sources.includes(source) || !lookup(slug)) return false

  dataset.writeDataPoint({ indexes: [slug], blobs: [slug, source] })
  return true
}
