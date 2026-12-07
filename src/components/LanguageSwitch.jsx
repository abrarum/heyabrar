"use client"
import { usePathname } from "next/navigation"
import { Globe } from "lucide-react"
import { englishPath } from "@/lib/german-routes.mjs"
import { languagesFor } from "@/lib/languages"
export default function LanguageSwitch({ blogPairs, footer = false }) {
  const path = usePathname()
  if (blogPairs && !blogPairs[path]) return null
  const german = path === "/de" || path.startsWith("/de/")
  const target = german ? "en" : "de"
  const href = blogPairs ? blogPairs[path] : german ? englishPath(path) : languagesFor(path).de
  if (!footer) {
    return (
      <span className="language-toggle" role="group" aria-label={german ? "Sprache" : "Language"}>
        {["en", "de"].map((code) => {
          const name = code === "en" ? "English" : "Deutsch"
          return code === target ? (
            <a key={code} href={href} hrefLang={code} lang={code} aria-label={name} title={name}>
              {code.toUpperCase()}
            </a>
          ) : (
            <span key={code} lang={code} aria-current="true" aria-label={name} title={name}>
              {code.toUpperCase()}
            </span>
          )
        })}
      </span>
    )
  }
  return (
    <a
      href={href}
      hrefLang={target}
      lang={target}
      className="footer-language"
    >
      <Globe size={16} aria-hidden="true" />
      {german ? "English" : "Deutsch"}
    </a>
  )
}
