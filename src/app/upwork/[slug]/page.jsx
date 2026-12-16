import { profileUrl } from "@/lib/upwork.mjs"
import { notFound } from "next/navigation"
import CaseStudy from "@/components/CaseStudy"
import { getWorkBySlug, WORK } from "@/lib/work"

export function generateStaticParams() {
  return WORK.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const study = getWorkBySlug((await params).slug)
  if (!study) notFound()
  return { title: study.seo.title, description: study.seo.description }
}

export default async function UpworkCaseStudy({ params }) {
  const study = getWorkBySlug((await params).slug)
  if (!study) notFound()

  return (
    <CaseStudy study={study} upwork>
      <section className="work-service-cta">
        <h2>Let’s discuss your project on Upwork.</h2>
        <a href={profileUrl} rel="noreferrer">
          View my Upwork profile <span aria-hidden="true">↗</span>
        </a>
      </section>
    </CaseStudy>
  )
}
