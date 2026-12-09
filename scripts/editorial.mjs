import { quoteComparison } from "./quote-comparison.mjs"
import { block } from "./blocks.mjs"
import assert from "node:assert/strict"
export function editorial(md, asset) {
  const fallback = md.renderer.rules.fence
  const labels = {
    takeaways: "Key takeaways",
    tip: "My recommendation",
    warning: "Watch out",
    comparison: "Compare your options",
  }
  md.renderer.rules.fence = (tokens, i, options, env, self) => {
    const { info, content } = tokens[i],
      kind = info.trim(),
      value = content.trim(),
      esc = md.utils.escapeHtml
    const rich = block(kind, value, esc, asset, env?.language)
    if (rich) return rich
    if (Object.hasOwn(labels, kind)) {
      assert(value, "Empty callout")
      return (
        '<aside class="note ' +
        kind +
        '"><strong>' +
        labels[kind] +
        "</strong><p>" +
        esc(value) +
        "</p></aside>"
      )
    }
    if (kind === "faq") {
      const [question, ...answer] = value.split("\n")
      assert(
        question && answer.join("").trim(),
        "FAQ needs question and answer",
      )
      return (
        '<details class="note"><summary>' +
        esc(question) +
        "</summary><p>" +
        esc(answer.join("\n")) +
        "</p></details>"
      )
    }
    if (kind === "youtube") {
      assert(/^[\w-]{11}$/.test(value), "Expected YouTube ID")
      return (
        '<iframe class="video" loading="lazy" title="Article video" src="https://www.youtube-nocookie.com/embed/' +
        value +
        '" allowfullscreen></iframe>'
      )
    }
    if (kind === "diagram") {
      const [src, ...caption] = value.split("\n")
      asset(src)
      assert(caption.join("").trim(), "Diagram needs a caption")
      const alt = esc(caption.join(" "))
      return (
        '<figure><img loading="lazy" src="' +
        esc(src) +
        '" alt="' +
        alt +
        '"><figcaption>' +
        alt +
        "</figcaption></figure>"
      )
    }
    if (kind === "calculator") {
      if (value === "quote-comparison") return quoteComparison(env?.language)
      assert(value === "monthly-cost", "Unknown calculator")
      if (env?.language === "de")
        return '<fieldset class="note" data-cost data-locale="de-DE" data-currency="EUR"><legend>Monatliche KI-Kosten</legend><label>Anfragen pro Monat <input type="number" min="0" step="1" value="1000"></label><label>Kosten pro Anfrage (€) <input type="number" min="0" step="any" value="0.01"></label><output aria-live="polite">10,00 €</output></fieldset>'
      return '<fieldset class="note" data-cost><legend>Monthly AI cost</legend><label>Requests per month <input type="number" min="0" step="1" value="1000"></label><label>Cost per request (USD) <input type="number" min="0" step="any" value="0.01"></label><output aria-live="polite">$10.00</output></fieldset>'
    }
    return fallback(tokens, i, options, env, self)
  }
}
