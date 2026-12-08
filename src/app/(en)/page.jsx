import { languagesFor } from "@/lib/languages"
import Script from "next/script"
import { CAL_EMBED_BOOTSTRAP } from "@/lib/calEmbedBootstrap.mjs"
import AbrarOrganic from "../AbrarOrganic"
import { FEATURED_CASE_STUDIES } from "@/lib/work"

const title = "HeyAbrar | Independent AI Product Architect & Engineer"
const description =
  "I work directly with founders and software teams to design, build, and launch AI products, from SaaS applications to enterprise search and automation."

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
    name: "Abrar",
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
