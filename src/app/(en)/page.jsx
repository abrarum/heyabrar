import { languagesFor } from "@/lib/languages"
import Script from "next/script"
import { CAL_EMBED_BOOTSTRAP } from "@/lib/calEmbedBootstrap.mjs"
import AbrarOrganic from "../AbrarOrganic"
import { FEATURED_CASE_STUDIES } from "@/lib/work"

const title = "AI Product Architect & Development Consultant | HeyAbrar"
const description =
  "Work directly with Abrar Ahmed, an independent AI engineer who builds AI products, improves RAG systems and takes prototypes into production."

export const metadata = {
  verification: { google: "JRMzw1C7gVnBldRG2dwuedsUf6jZWU5JtU47o_DDcX0" },
  title,
  description,
  alternates: {
    canonical: "/",
    languages: languagesFor("/"),
  },
  openGraph: {
    title,
    description,
    type: "website",
  },
}

export default function HomePage() {
  const profile = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://heyabrar.com/#abrar",
    name: "Abrar Ahmed",
    alternateName: "HeyAbrar",
    url: "https://heyabrar.com/",
    jobTitle: "Independent AI Product Architect & Engineer",
    description,
    knowsAbout: ["AI product development", "Software architecture", "Enterprise search", "AI automation"],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }} />
      <Script id="homepage-calendar">{CAL_EMBED_BOOTSTRAP}</Script>
      <AbrarOrganic featuredCaseStudies={FEATURED_CASE_STUDIES} />
    </>
  )
}
