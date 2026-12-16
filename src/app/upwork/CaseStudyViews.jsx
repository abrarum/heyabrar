"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef } from "react"
import { entrySource, observeView } from "@/lib/upworkViews.mjs"

export default function CaseStudyViews() {
  const path = usePathname()
  const last = useRef(null)

  useEffect(() => {
    if (last.current?.path !== path) {
      const source = last.current ? "internal" : entrySource(
        document.referrer, location.origin, performance.getEntriesByType("navigation")[0]?.type,
      )
      last.current = { path, source }
    }
    const match = /^\/upwork\/([a-z0-9-]+)$/.exec(path)
    if (match) return observeView(match[1], last.current.source)
  }, [path])

  return null
}
