"use client"
import { usePathname } from "next/navigation"
import { languagesFor } from "@/lib/languages"
export default function LanguageSwitch({ blogPairs }) {
  const path = usePathname()
  if (blogPairs && !blogPairs[path]) return null
  const german = path.startsWith("/de/")
  return (
    <a
      href={blogPairs ? blogPairs[path] : german ? path.slice(3) : languagesFor(path).de}
      hrefLang={german ? "en" : "de"}
    >
      {german ? "English" : "Deutsch"}
    </a>
  )
}
