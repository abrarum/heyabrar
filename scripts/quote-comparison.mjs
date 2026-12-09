import { quoteBudget } from "../src/lib/quote-budget.mjs"

export function quoteComparison(language = "en") {
  const de = language === "de"
  const defaults = {}
  function field(key, label, value, min = 0, step = 1) {
    defaults[key] = value
    return `<label>${label}<input type="number" name="${key}" required min="${min}" step="${step}" value="${value}"></label>`
  }
  function quote(id, launch, fixed) {
    return `<fieldset><legend>${de ? "Angebot" : "Quote"} ${id}</legend>` +
      field("launch" + id, de ? "Einmalige Kosten (€)" : "Launch ($)", launch, 0, 0.01) +
      field("fixed" + id, de ? "Monatliche Fixkosten (€)" : "Fixed per month ($)", fixed, 0, 0.01) +
      field("rate" + id, de ? "KI pro Antwort (€)" : "AI per answer ($)", de ? 0.0045 : 0.005, 0, "any") + "</fieldset>"
  }
  const hosting = de ? 4.5 : 5
  return `<fieldset class="note quote-budget" lang="${de ? "de" : "en"}"><legend>${de ? "Kostenvergleich in Euro (netto)" : "Compare costs in USD"}</legend>` +
    field("months", de ? "Laufzeit in Monaten" : "Months after launch", 12, 1) +
    field("customers", de ? "Kunden pro Monat" : "Customers per month", 100) +
    field("questions", de ? "Fragen pro Kunde und Monat" : "Questions per customer each month", 40) +
    '<div>' + quote("A", 14000, 600 + hosting) + quote("B", 16000, 350 + hosting) + '</div>' +
    '<output aria-live="polite">' + quoteBudget(defaults, language) + '</output>' +
    '<button type="button" data-example>' + (de ? "Beispiel wiederherstellen" : "Restore example") + '</button></fieldset>'
}
