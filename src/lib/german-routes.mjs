const projects = {
  "krafted-ai-shopify-app": "krafted-ki-shopify-app",
  "cryptozilla-mobile-wallet": "cryptozilla-mobile-krypto-wallet",
  "bsi-incident-reporting-platform": "bsi-meldeplattform-fuer-sicherheitsvorfaelle",
  "ai-guest-assistant": "ki-gaesteassistent",
  "talentfilter-ai-screening": "talentfilter-ki-bewerberauswahl",
  "adac-rag-semantic-search": "adac-rag-semantische-suche",
  "sandoz-global-web-platform": "sandoz-globale-webplattform",
  "mpidr-scientist-migration": "mpidr-forschungsmigration",
  "curvetrace-bezier-detection": "curvetrace-bezierkurven-erkennung",
  "mintfit-ai-coaching": "mintfit-ki-coaching",
  "marc-o-polo-cms-migration": "marc-o-polo-cms-umstellung",
}
const topics = {
  "ai-product-development": "ki-produktentwicklung",
  "ai-architecture": "ki-architektur",
  rag: "rag",
  "ai-agents": "ki-agenten",
  shopify: "shopify",
  "ai-automation": "ki-automatisierung",
}
function lookup(map, key) {
  if (!Object.hasOwn(map, key)) throw new Error("Missing German URL for " + key)
  return map[key]
}
const reverse = map => new Map(Object.entries(map).map(([key, value]) => [value, key]))
const projectKeys = reverse(projects)
const topicKeys = reverse(topics)
export const projectSlug = key => lookup(projects, key)
export const projectKey = slug => projectKeys.get(slug)
export const projectPath = key => "/de/projekte/" + projectSlug(key)
export const topicSlug = key => lookup(topics, key)
export const topicKey = slug => topicKeys.get(slug)
export const topicPath = key => "/de/blog/thema/" + topicSlug(key)

export const localizedPaths = {
  "/": "/de",
  "/rag-consulting": "/de/rag-beratung",
  "/work": "/de/projekte",
  "/shopify-custom-app-development": "/de/shopify-app-entwicklung",
  ...Object.fromEntries(Object.keys(projects).map(key => ["/work/" + key, projectPath(key)])),
  ...Object.fromEntries(Object.keys(topics).map(key => ["/blog/topic/" + key, topicPath(key)])),
}
const originals = reverse(localizedPaths)
export const englishPath = path => originals.get(path) ?? path.replace(/^\/de(?=\/)/, "")
export const germanPath = path => localizedPaths[path] ?? "/de" + path

// Only routes that were public before the migration need permanent redirects.
export const redirects = Object.entries(localizedPaths)
  .filter(([en]) => en.startsWith("/work") || en === "/shopify-custom-app-development" || en === "/blog/topic/ai-architecture")
  .map(([en, destination]) => ({ source: "/de" + en, destination, statusCode: 301 }))
