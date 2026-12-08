import { projectPath } from "@/lib/routes.mjs"
import { languagesFor } from "@/lib/languages"
import Image from "next/image"
import Link from "next/link"
import PortfolioFooter from "@/components/PortfolioFooter"
import PortfolioHeader from "@/components/PortfolioHeader"
import { WORK } from "@/lib/work"

export const metadata = {
  title: "AI Development & Software Engineering Case Studies | HeyAbrar",
  description:
    "Explore how Abrar Ahmed built a Shopify app, improved search across two million documents and helped fitness coaches draft training plans in minutes.",
  alternates: {
    canonical: "/work", languages: languagesFor("/work"),
  },
}

export default function WorkPage() {
  return (
    <div className="portfolio-page">
      <PortfolioHeader />
      <main>
        <section className="work-index-hero">
          <p className="portfolio-eyebrow">Selected work</p>
          <h1>AI and software projects I’ve built</h1>
          <p className="work-index-intro">
            These case studies focus on my contribution, the constraints that
            shaped the architecture, and what changed after the work shipped.
          </p>
        </section>

        <section className="work-index-grid" aria-label="Case studies">
          {WORK.map((study, index) => (
            <article className="work-index-card" key={study.slug}>
              <Link
                className="work-index-image"
                href={projectPath(study.slug)}
                aria-label={`Read ${study.title}`}
              >
                <Image
                  src={study.featuredImageUrl}
                  alt={study.featuredImageAlt}
                  fill
                  priority={index === 0}
                  sizes="(max-width: 900px) 92vw, 44vw"
                  unoptimized
                />
                <span className="work-index-type">Case study</span>
              </Link>
              <div className="work-index-content">
                <div className="work-index-meta">
                  <span>{study.industry}</span>
                  <span>{study.role}</span>
                </div>
                <h2>
                  <Link href={projectPath(study.slug)}>{study.title}</Link>
                </h2>
                <p>{study.summary}</p>
                <Link className="text-link" href={projectPath(study.slug)}>
                  Read the decision trail <span aria-hidden="true">→</span>
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
      <PortfolioFooter />
    </div>
  )
}
