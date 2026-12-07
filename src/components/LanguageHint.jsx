"use client"
import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
export default function LanguageHint() {
  const path = usePathname()
  const [hint, setHint] = useState(null)
  useEffect(() => {
    const lang = document.documentElement.lang
    const other = lang === "de" ? "en" : "de"
    const url = document
      .querySelector('link[hreflang="' + other + '"]')
      ?.getAttribute("href")
    function save(value) {
      try {
        localStorage.setItem("hey-language", value)
      } catch {}
    }
    function click(e) {
      const link = e.target.closest("a")
      if (
        link &&
        link.origin === location.origin &&
        url && link.pathname === new URL(url, location.href).pathname
      )
        save(other)
    }
    document.addEventListener("click", click, true)
    let saved
    try {
      saved = localStorage.getItem("hey-language")
    } catch {}
    const controller = new AbortController()
    async function suggest() {
      let preferred = saved || navigator.language.split("-")[0]
      if (!saved && url && other === "de" && preferred === "en") {
        try {
          const response = await fetch("/api/language", {
            signal: controller.signal,
          })
          if ((await response.json()).suggestGerman) preferred = "de"
        } catch {}
      }
      if (controller.signal.aborted) return
      setHint(
        url && preferred === other
          ? {
              url,
              other,
              dismiss() {
                save(lang)
                setHint(null)
              },
            }
          : null,
      )
    }
    const frame = requestAnimationFrame(suggest)
    return () => {
      controller.abort()
      cancelAnimationFrame(frame)
      document.removeEventListener("click", click, true)
    }
  }, [path])
  if (!hint) return null
  const de = hint.other === "de"
  return (
    <aside
      lang={hint.other}
      style={{
        position: "fixed",
        bottom: 16,
        left: 16,
        zIndex: 9999,
        background: "#fffaf2",
        color: "#660033",
        border: "1px solid #dbcac3",
        borderRadius: 24,
        padding: "10px 16px",
        boxShadow: "0 6px 24px #38152522",
        fontSize: 16,
      }}
    >
      <a
        style={{ color: "inherit" }}
        href={new URL(hint.url, location.href).pathname}
      >
        {de ? "Auf Deutsch ansehen" : "View in English"}
      </a>
      <button
        style={{
          background: "transparent",
          color: "inherit",
          border: 0,
          padding: "4px 12px",
          cursor: "pointer",
        }}
        aria-label={de ? "Schließen" : "Dismiss"}
        onClick={hint.dismiss}
      >
        ×
      </button>
    </aside>
  )
}
