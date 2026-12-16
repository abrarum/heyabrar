import { profileUrl } from "@/lib/upwork.mjs"
import Link from "next/link"
import "../globals.css"
import "./upwork.css"
import CaseStudyViews from "./CaseStudyViews"

export const metadata = {
  metadataBase: new URL("https://heyabrar.com"),
  robots: { index: false, follow: false },
  referrer: "same-origin",
  title: "Selected work | Abrar Ahmed",
  description: "Software engineering case studies by Abrar Ahmed for clients on Upwork.",
}

export default function UpworkLayout({ children }) {
  return (
    <html lang="en">
      <body className="portfolio-page">
        <header className="portfolio-header">
          <div className="portfolio-bar">
            <Link className="portfolio-brand" href="/upwork">HeyAbrar</Link>
            <a
              className="portfolio-nav-cta"
              href={profileUrl}
              rel="noreferrer"
            >
              Upwork profile <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>
        <main>{children}</main>
        <CaseStudyViews />
      </body>
    </html>
  )
}
