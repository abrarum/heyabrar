import { projectKey, projectPath, projectSlug } from "@/lib/routes.mjs"
import { languagesFor } from "@/lib/languages"
import CaseStudy from "@/components/CaseStudy"
import { notFound } from "next/navigation"
import PortfolioFooter from "@/components/PortfolioFooter"
import PortfolioHeader from "@/components/PortfolioHeader"
import { getWorkBySlug, WORK } from "@/lib/work"
import { posts } from "@/lib/posts.json"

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
        <CaseStudy study={study} guide={guide} />
      </main>
      <PortfolioFooter />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  )
}
