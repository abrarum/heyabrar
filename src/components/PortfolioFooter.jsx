import Link from "next/link"
import LanguageSwitch from "@/components/LanguageSwitch"

export default function PortfolioFooter({ blogPairs }) {
  return (
    <footer className="portfolio-footer">
      <p>© 2026 HeyAbrar</p>
      <div>
        <Link href="/">Home</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/work">Selected work</Link>
        <Link href="/shopify-custom-app-development">
          Shopify app development
        </Link>
        <Link href="/#contact">Contact</Link>
      </div>
      <LanguageSwitch footer blogPairs={blogPairs} />
    </footer>
  )
}
