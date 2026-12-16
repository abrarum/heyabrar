import fs from "node:fs"
import { germanPath } from "../src/lib/german-routes.mjs"
import path from "node:path"
import { parse } from "@babel/parser"
const dict = JSON.parse(fs.readFileSync("src/locales/de.json", "utf8"))
const missing = new Set()
const { blogPairs, germanPosts } = JSON.parse(fs.readFileSync("src/lib/posts.json", "utf8"))
const hasGermanBlog = germanPosts.length > 0
const files = [
  "lib/topics.mjs",
  "app/(en)/rag-consulting/page.jsx",
  "app/(en)/rag-consulting/Enquiry.jsx",
  ...["Library.jsx", "ArticleBody.jsx", "layout.jsx", "page.jsx", "[slug]/page.jsx",
    "page/[number]/page.jsx", "topic/[topic]/page.jsx", "feed.xml/route.js"
  ].map(file => "app/(en)/blog/" + file),
  "app/AbrarOrganic.jsx",
  "app/(en)/page.jsx",
  "app/(en)/work/page.jsx",
  "app/(en)/work/[slug]/page.jsx",
  "app/(en)/shopify-custom-app-development/page.jsx",
  "app/(en)/shopify-custom-app-development/ShopifyLanding.jsx",
  ...["PlatformMenu", "PortfolioHeader", "PortfolioFooter", "CaseStudy"].map(
    (x) => "components/" + x + ".jsx",
  ),
  ...[
    "services.js",
    "work.js",
    "workMedia.js",
    "testimonials.js",
    "shopifyLanding.mjs",
  ].map((x) => "lib/" + x),
]
// Compile the translated views from the English sources. No dictionary shipped to the browser.
for (const f of files) {
  const src = fs.readFileSync("src/" + f, "utf8")
  const changes = []
  function visit(n, p) {
    if (!n || typeof n !== "object") return
    // The alternate-language helper always takes an English path.
    if (n.type === "CallExpression" && n.callee.name === "languagesFor") return
    if (n.type === "StringLiteral" || n.type === "JSXText") {
      const key = n.value.trim().replace(/\s+/g, " ")
      const jsx = n.type === "JSXText"
      const field = p.key?.name || p.key?.value || p.name?.name
      const protectedField = [
        "@type",
        "client",
        "company",
        "clientName",
        "shortTitle",
        "name",
        "slug",
        "gradient",
        "id",
        "className",
        "type",
        "src",
        "d",
        "fontFamily",
        "allow",
      ].includes(field)
      let value = protectedField && !(field === "name" && (f === "lib/work.js" || f.endsWith("shopify-custom-app-development/page.jsx"))) ? undefined : dict[key]
      if (
        !protectedField &&
        !value &&
        /[a-zA-Z]/.test(key) &&
        (jsx ||
          [
            "title",
            "description",
            "label",
            "placeholder",
            "alt",
            "summary",
            "abrarQuote",
            "answer",
            "question",
            "impact",
            "decision",
            "constraint",
          ].includes(field))
      )
        missing.add(key)
      if (key === "/de" && field === "href") value = "/"
      else if (
        n.value === "/" ||
        /^\/(work(?:\/|$)|#|rag-consulting|shopify-custom-app-development)/.test(key)
      ) {
        const [route, fragment] = key.split("#")
        value = germanPath(route) + (fragment ? "#" + fragment : "")
      }
      if (key === "https://heyabrar.com/shopify-custom-app-development")
        value = "https://heyabrar.com" + germanPath("/shopify-custom-app-development")
      if (key === "@/lib/routes.mjs" || key === "./routes.mjs")
        value = "@/lib/german-routes.mjs"
      if (
        key.startsWith("@/") &&
        files.some((file) => "@/" + file.replace(/\.jsx?$/, "") === key)
      )
        value = key.replace("@/", "@/generated-de/")
      if ((hasGermanBlog || f.includes("/blog/")) && /^\/blog(?:\/|$)/.test(key))
        value = blogPairs[key] ?? (key === "/blog/page/" ? "/de/blog/seite/" : "/de" + key)
      if (key === "./blog.css") value = "@/app/(en)/blog/blog.css"
      if (key.endsWith(".module.css"))
        value = "@/" + path.posix.join(path.dirname(f), key)
      if (value && value !== key) {
        const replacement = jsx
          ? n.value.replace(
              /\S[\s\S]*\S|\S/,
              () => "{" + JSON.stringify(value) + "}",
            )
          : JSON.stringify(value)
        changes.push([n.start, n.end, replacement])
      }
    }
    for (const k in n)
      if (!["loc", "extra", "comments", "tokens"].includes(k)) visit(n[k], n)
  }
  visit(parse(src, { sourceType: "module", plugins: ["jsx"] }))
  let out = src
  for (const [a, b, v] of changes.sort((a, b) => b[0] - a[0]))
    out = out.slice(0, a) + v + out.slice(b)
  out = out
    .replace('import { posts } from "@/lib/posts.json"', 'import { germanPosts as posts } from "@/lib/posts.json"')
    .replaceAll(" out of 5 stars", " von 5 Sternen")
    .replaceAll(" screenshot gallery", " – Bildergalerie")
    .replaceAll(": Link to ", ": Link zu ")
    .replaceAll("Read ${study.title}", "Projekt ansehen: ${study.title}")
  if (f.includes("/blog/")) {
    out = out.replace("import { posts, preview", "import { germanPosts as posts, preview")
      .replace('"Draft"', '"Entwurf"')
      .replace('"Updated"', '"Aktualisiert am"')
      .replace('"articles | HeyAbrar"', '" | HeyAbrar"')
      .replace('"Artikel | HeyAbrar"', '" | HeyAbrar"')
      .replace('"KI-Produkte entwickeln | Seite"', '"KI-Produkte entwickeln | Seite "')
      .replaceAll("heyabrar.com/blog", "heyabrar.com/de/blog")
      .replace(">AI product engineering<", ">Entwicklung von KI-Produkten<")
  }
  const target = "src/generated-de/" + f
  fs.mkdirSync(path.dirname(target), { recursive: true })
  fs.writeFileSync(
    target,
    "// Generated by scripts/german.mjs. Edit the English view or de.json.\n" +
      out,
  )
}
if (missing.size)
  throw Error("Missing German translations: " + [...missing].join(" | "))
