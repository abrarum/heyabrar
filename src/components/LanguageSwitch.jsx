"use client"
import { usePathname } from "next/navigation"
import { englishPath } from "@/lib/german-routes.mjs"
import { languagesFor } from "@/lib/languages"
export default function LanguageSwitch({ blogPairs }) {
  const path = usePathname()
  if (blogPairs && !blogPairs[path]) return null
  const german = path.startsWith("/de/")
  return (
    <a
      href={blogPairs ? blogPairs[path] : german ? englishPath(path) : languagesFor(path).de}
      hrefLang={german ? "en" : "de"}
    >
      {german ? "English" : "Deutsch"}
    </a>
  )
}
