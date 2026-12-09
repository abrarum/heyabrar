"use client"
import { quoteBudget } from "@/lib/quote-budget.mjs"
import { useEffect, useRef } from "react"
export default function ArticleBody({ html, slug }) {
  const ref = useRef(null)
  useEffect(() => {
    const body = ref.current
    const measure = () => {
      const rect = body.getBoundingClientRect()
      if (
        rect.height &&
        rect.bottom > 0 &&
        rect.top + rect.height * 0.9 <= innerHeight
      ) {
        window.dispatchEvent(new CustomEvent("article-read", { detail: slug }))
        window.removeEventListener("scroll", measure)
      }
    }
    window.addEventListener("scroll", measure, { passive: true })
    const frame = requestAnimationFrame(measure)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener("scroll", measure)
    }
  }, [slug])
  function decide(e) {
    const button = e.target.closest("button")
    if (button?.hasAttribute("data-example")) {
      const budget = button.closest(".quote-budget")
      for (const field of budget.querySelectorAll("input")) field.value = field.defaultValue
      calculate(e)
      return
    }
    const box = button?.closest(".decision")
    if (!box) return
    const steps = Array.from(box.querySelectorAll("[data-step]"))
    const choice = button.dataset.choice
    const index =
      choice === undefined
        ? 0
        : choice === "next"
          ? steps.indexOf(button.parentElement) + 1
          : -1
    steps.forEach((s, i) => {
      s.hidden = i !== index
    })
    box.querySelector("output").value = index === -1 ? choice : ""
    box
      .querySelector(
        index === -1 ? "[data-reset]" : "[data-step]:not([hidden]) button",
      )
      .focus()
  }
  function calculate(e) {
    const budget = e.target.closest(".quote-budget")
    if (budget) {
      const fields = [...budget.querySelectorAll("input")]
      budget.querySelector("output").value = fields.every(field => field.validity.valid)
        ? quoteBudget(Object.fromEntries(fields.map(field => [field.name, field.valueAsNumber])), budget.lang)
        : budget.lang === "de"
          ? "Bitte füllen Sie alle Felder aus. Die Laufzeit beträgt mindestens einen Monat. Negative Beträge sind nicht möglich."
          : "Fill in each field. Use at least one month and no negative amounts."
      return
    }
    const group = e.target.closest("[data-progress]")
    if (group) {
      const bar = group.querySelector("progress")
      bar.value = group.querySelectorAll(":checked").length
      group.querySelector("output").value = bar.value + " / " + bar.max
      for (const item of group.querySelectorAll("p"))
        item.hidden = item.hasAttribute("data-full") !== (bar.value === bar.max)
      return
    }
    const box = e.target.closest("[data-cost]")
    if (!box) return
    const fields = Array.from(box.querySelectorAll("input"))
    const total = fields.reduce((n, f) => n * f.valueAsNumber, 1)
    box.querySelector("output").value =
      fields.every((f) => f.validity.valid) && Number.isFinite(total)
        ? total.toLocaleString(box.dataset.locale || "en-US", { style: "currency", currency: box.dataset.currency || "USD" })
        : "Enter valid non-negative numbers"
  }
  return (
    <div
      ref={ref}
      className="article-body"
      onClick={decide}
      onInput={calculate}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
