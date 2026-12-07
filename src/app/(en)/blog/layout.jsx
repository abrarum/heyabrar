import { blogPairs } from "@/lib/posts.json"
import Header from "@/components/PortfolioHeader"
import Footer from "@/components/PortfolioFooter"
import "highlight.js/styles/github.css"
import "./blog.css"

export default function Layout({ children }) {
  return (
    <>
      <Header blogPairs={blogPairs} />
      <main className="journal">{children}</main>
      <Footer blogPairs={blogPairs} />
    </>
  )
}
