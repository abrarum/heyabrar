import test from "node:test"
import assert from "node:assert/strict"
import { quoteBudget } from "../src/lib/quote-budget.mjs"
import { quoteComparison } from "../scripts/quote-comparison.mjs"

const defaults = Object.fromEntries([...quoteComparison().matchAll(/name="(\w+)"[^>]*value="([^"]+)"/g)]
  .map(([, name, value]) => [name, Number(value)]))

test("the article's launch and support costs cross over at eight months", () => {
  assert.equal(quoteBudget(defaults), [
    "A · $625/month · $21,500 total",
    "B · $375/month · $20,500 total",
    "B saves $1,000 over 12 months.",
  ].join("\n"))
  assert.match(quoteBudget({ ...defaults, months: 3 }), /A saves \$1,250 /)
  assert.match(quoteBudget({ ...defaults, months: 8 }), /Both cost the same/)
})

test("each vendor's AI costs respond independently to usage", () => {
  assert.match(quoteBudget({ ...defaults, questions: 400 }), /\$805\/month.*\nB · \$555\/month/)
  assert.match(quoteBudget({ ...defaults, questions: 10 }), /\$610\/month.*\nB · \$360\/month/)
  assert.match(quoteBudget({ ...defaults, rateB: 0 }), /\$625\/month.*\nB · \$355\/month/)
  assert.match(quoteBudget({ ...defaults, customers: 0 }), /\$605\/month.*\nB · \$355\/month/)
})

test("German net costs use the example euro rate for hosting and AI", () => {
  const values = Object.fromEntries([...quoteComparison("de").matchAll(/name="(\w+)"[^>]*value="([^"]+)"/g)]
    .map(([, name, value]) => [name, Number(value)]))
  const result = changes => quoteBudget({ ...values, ...changes }, "de").replaceAll("\u00a0", " ")
  assert.match(result(), /622,50 € pro Monat\n21.470 € gesamt/)
  assert.match(result(), /372,50 € pro Monat\n20.470 € gesamt/)
  assert.match(result({ months: 3 }), /Mit A sparen Sie in 3 Monaten 1.250 €/)
  assert.match(result({ months: 8 }), /beide gleich viel/)
  assert.match(result({ questions: 10 }), /609 € pro Monat\n.*\nB · 359 € pro Monat/)
  assert.match(result({ questions: 400 }), /784,50 € pro Monat\n.*\nB · 534,50 € pro Monat/)
})
