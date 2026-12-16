import Link from "next/link"
import { WORK } from "@/lib/work"

export default function UpworkIndex() {
  return (
    <section className="upwork-index" aria-labelledby="selected-work">
      <p className="portfolio-eyebrow">Abrar Ahmed</p>
      <h1 id="selected-work">Selected work</h1>
      <ol>
        {WORK.map((study, index) => (
          <li key={study.slug}>
            <Link href={"/upwork/" + study.slug}>
              <span className="portfolio-eyebrow" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{study.shortTitle}<small>{study.industry}</small></span>
              <strong>{study.title}</strong>
              <span aria-hidden="true">→</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  )
}
