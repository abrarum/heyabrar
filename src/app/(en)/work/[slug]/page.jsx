import { projectKey, projectPath, projectSlug } from "@/lib/routes.mjs"
import { languagesFor } from "@/lib/languages"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import PortfolioFooter from "@/components/PortfolioFooter"
import PortfolioHeader from "@/components/PortfolioHeader"
import { getWorkBySlug, WORK } from "@/lib/work"
import { posts } from "@/lib/posts.json"
import { getWorkGallery } from "@/lib/workMedia"


export function generateStaticParams() {
  return WORK.map((study) => ({ slug: projectSlug(study.slug) }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const study = getWorkBySlug(projectKey(slug))

  if (!study) {
    return {}
  }

  return {
    title: study.seo.title,
    description: study.seo.description,
    alternates: {
      languages: languagesFor("/work/" + study.slug),
      canonical: projectPath(study.slug),
    },
    openGraph: {
      title: study.seo.title,
      description: study.seo.description,
      type: "article",
      images: [
        {
          url: study.featuredImageUrl,
          alt: study.featuredImageAlt,
        },
      ],
    },
  }
}

export default async function WorkDetailPage({ params }) {
  const { slug } = await params
  const study = getWorkBySlug(projectKey(slug))

  if (!study) {
    notFound()
  }

  const currentIndex = WORK.findIndex((item) => item.slug === study.slug)
  const nextStudy = WORK[(currentIndex + 1) % WORK.length]
  const gallery = getWorkGallery(study.slug)
  const guide = posts.find((post) => post.caseStudy === study.slug && post.status === "published")

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: study.title,
    description: study.seo.description,
    image: study.featuredImageUrl,
    author: {
      "@type": "Person",
      "@id": "https://heyabrar.com/#abrar",
      name: "Abrar Ahmed",
      url: "https://heyabrar.com/#about",
    },
    mainEntityOfPage: "https://heyabrar.com" + projectPath(study.slug),
  }

  return (
    <div className="portfolio-page">
      <PortfolioHeader />
      <main>
        <article>
          <header className="work-detail-hero">
            <Link className="work-back-link" href="/work">
              <span aria-hidden="true">←</span> All selected work
            </Link>
            <div className="work-detail-heading">
              <div>
                <p className="portfolio-eyebrow">{study.industry}</p>
                <h1>{study.title}</h1>
                <p className="work-detail-summary">{study.summary}</p>
              </div>
              <dl className="work-detail-meta">
                <div>
                  <dt>Client</dt>
                  <dd>{study.client}</dd>
                </div>
                <div>
                  <dt>My role</dt>
                  <dd>{study.role}</dd>
                </div>
                {study.website && (
                  <div>
                    <dt>Website</dt>
                    <dd>
                      <a
                        className="work-meta-link"
                        href={study.website.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {study.website.name} <span aria-hidden="true">↗</span>
                      </a>
                    </dd>
                  </div>
                )}
                {study.platform && (
                  <div>
                    <dt>Platform</dt>
                    <dd>
                      {study.platform.href ? (
                        <Link className="work-meta-link" href={study.platform.href}>
                          {study.platform.name} <span aria-hidden="true">↗</span>
                        </Link>
                      ) : (
                        <span className="work-meta-value">{study.platform.name}</span>
                      )}
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </header>

          <section className="work-highlight-strip" aria-label="Project highlights">
            {study.highlights.map((highlight) => (
              <div key={highlight.label}>
                <strong>{highlight.value}</strong>
                <span>{highlight.label}</span>
              </div>
            ))}
          </section>
          {study.highlightsNote && (
            <p className="work-highlight-note">{study.highlightsNote}</p>
          )}

          <section className="work-stack">
            <p className="portfolio-eyebrow">Technology</p>
            <div>
              {study.stack.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>
          </section>

          <div className="work-narrative">
            <aside className="work-narrative-label">
              {study.contextLabel ?? "Context"}
            </aside>
            <section>
              <h2>{study.contextTitle ?? "The engineering premise"}</h2>
              {study.context.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>

            <aside className="work-narrative-label">
              {study.contributionLabel ?? "Contribution"}
            </aside>
            <section>
              <h2>{study.contributionTitle ?? "My ownership"}</h2>
              {study.contribution.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {guide && (
                <Link className="text-link" href={"/blog/" + guide.slug}>
                  {guide.title} <span aria-hidden="true">→</span>
                </Link>
              )}
            </section>
          </div>

          {gallery && (
            <section className="work-gallery" id="screenshots" aria-labelledby="work-gallery-title">
              <div className="work-gallery-heading">
                <div>
                  <p className="portfolio-eyebrow">{gallery.eyebrow}</p>
                  <h2 id="work-gallery-title">{gallery.title}</h2>
                </div>
                <p>{gallery.description}</p>
              </div>
              <div
                className="work-gallery-track"
                tabIndex="0"
                aria-label={`${gallery.title} screenshot gallery`}
              >
                {gallery.screenshots.map((screenshot, index) => (
                  <figure className="work-gallery-card" key={screenshot.src}>
                    <div className="work-gallery-image">
                      <Image
                        src={screenshot.src}
                        alt={screenshot.alt}
                        fill
                        sizes="(max-width: 720px) 88vw, 720px"
                        unoptimized
                      />
                    </div>
                    <figcaption>
                      <span>{String(index + 1).padStart(2, "0")}</span>
                      <strong>{screenshot.title}</strong>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section className="decision-trail">
            <div className="decision-trail-intro">
              <p className="portfolio-eyebrow">
                {study.decisionEyebrow ?? "Decision trail"}
              </p>
              <h2>{study.decisionTitle ?? "Constraints became architecture."}</h2>
              <p>
                {study.decisionDescription ??
                  "Each decision below connects a concrete limitation to the engineering response and its practical effect."}
              </p>
            </div>
            <ol>
              {study.decisions.map((decision, index) => (
                <li key={decision.constraint}>
                  <span className="decision-index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="decision-label">Constraint</p>
                    <h3>{decision.constraint}</h3>
                  </div>
                  <div>
                    <p className="decision-label">Decision</p>
                    <p>{decision.decision}</p>
                  </div>
                  <div>
                    <p className="decision-label">Impact</p>
                    <p>{decision.impact}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="work-outcomes">
            <div>
              <p className="portfolio-eyebrow">Outcome</p>
              <h2>{study.outcomeTitle ?? "What the work produced"}</h2>
            </div>
            <ul>
              {study.outcomes.map((outcome) => (
                <li key={outcome}>{outcome}</li>
              ))}
            </ul>
          </section>

          <blockquote className="work-reflection">
            <p>{study.reflection}</p>
            <cite><Link href="/#about">Abrar Ahmed</Link></cite>
          </blockquote>

          {study.cta && (
            <section className="work-service-cta">
              <p className="portfolio-eyebrow">{study.cta.eyebrow}</p>
              <h2>{study.cta.title}</h2>
              <p>{study.cta.description}</p>
              <Link href={study.cta.href}>
                {study.cta.label} <span aria-hidden="true">→</span>
              </Link>
            </section>
          )}

          <nav className="work-next" aria-label="Next case study">
            <span>Next case study</span>
            <Link href={projectPath(nextStudy.slug)}>
              {nextStudy.title} <span aria-hidden="true">→</span>
            </Link>
          </nav>
        </article>
      </main>
      <PortfolioFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  )
}
