import Link from "next/link"
import LanguageSwitch from "@/components/LanguageSwitch"

export default function PortfolioFooter({ blogPairs, contactHref = "/#contact" }) {
  return (
    <footer className="portfolio-footer">
      <p>© 2026 HeyAbrar</p>
      <div>
        <Link href="/">Home</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/work">Selected work</Link>
        <Link href="/rag-consulting">RAG consulting</Link>
        <Link href="/shopify-custom-app-development">
          Shopify app development
        </Link>
        <Link href={contactHref}>Contact</Link>
      </div>
      <LanguageSwitch footer blogPairs={blogPairs} />
    </footer>
  )
}
