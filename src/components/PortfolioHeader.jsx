"use client"

import { Menu, X } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import LanguageSwitch from "@/components/LanguageSwitch"
import PlatformMenu, { PLATFORMS } from "./PlatformMenu"

const links = [
  { href: "/work", label: "Selected work" },
  { href: "/blog", label: "Blog" },
  { href: "/#about", label: "About" },
  { href: "/#reviews", label: "References" },
]

export default function PortfolioHeader({ blogPairs, contactHref = "/#contact" }) {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === "Escape") {
        setOpen(false)
        toggle.current?.focus()
      }
    }
    const desktop = window.matchMedia("(min-width: 901px)")
    const close = () => setOpen(false)
    desktop.addEventListener("change", close)
    document.addEventListener("pointerdown", closeOutside)
    document.addEventListener("focusin", closeOutside)
    document.addEventListener("keydown", escape)
    return () => {
      desktop.removeEventListener("change", close)
      document.removeEventListener("pointerdown", closeOutside)
      document.removeEventListener("focusin", closeOutside)
      document.removeEventListener("keydown", escape)
    }
  }, [open])

  return (
    <header ref={header} className="portfolio-header" onClick={(event) => {
      if (event.target.closest("a")) setOpen(false)
    }}>
      <div className="portfolio-bar">
        <Link className="portfolio-brand" href="/" aria-label="HeyAbrar home">HeyAbrar</Link>
        <button
          ref={toggle}
          type="button"
          className="portfolio-toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          aria-label={open ? "Close menu" : "Menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav id="primary-navigation" className="portfolio-nav" aria-label="Primary navigation" data-open={open}>
          <PlatformMenu currentPath={path} triggerClassName="portfolio-platform-trigger" />
          {PLATFORMS.map(({ href, title }) => (
            <Link className="portfolio-mobile-service" key={href} href={href} aria-current={path === href ? "page" : undefined}>
              {title}
            </Link>
          ))}
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : path.startsWith(`${href}/`) ? "location" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="portfolio-actions">
          <LanguageSwitch blogPairs={blogPairs} />
          <Link className="portfolio-nav-cta" href={contactHref}>Contact</Link>
        </div>
      </div>
    </header>
  )
}
