import { ArrowUp } from "lucide-react"
import Link from "next/link"
import LanguageSwitch from "@/components/LanguageSwitch"

export default function PortfolioFooter({ blogPairs, contactHref = "/#contact" }) {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer-grid">
        <div className="portfolio-details">
          <Link className="portfolio-brand" href="/" aria-label="HeyAbrar home">HeyAbrar</Link>
          <a href="mailto:info@heyabrar.com">info@heyabrar.com</a>
          <a href="tel:+4917642030519"><span>Germany</span> +49 176 4203 0519</a>
          <a href="tel:+16507708841"><span>USA</span> +1 650 770 8841</a>
        </div>
        <div>
          <p>Explore</p>
          <Link href="/work">Selected work</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/#about">About</Link>
          <Link href="/#reviews">References</Link>
        </div>
        <div>
          <p>Services</p>
          <Link href="/#services">All services</Link>
          <Link href="/rag-consulting">RAG consulting</Link>
          <Link href="/shopify-custom-app-development">Shopify app development</Link>
          <Link href="/#process">Process</Link>
          <Link href={contactHref}>Contact</Link>
        </div>
        <div className="portfolio-utilities">
          <span>© 2026 HeyAbrar</span>
          <LanguageSwitch footer blogPairs={blogPairs} />
          <a href="#">Back to top <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  )
}
