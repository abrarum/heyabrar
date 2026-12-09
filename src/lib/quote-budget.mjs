// Round each monthly bill to cents before comparing the full contract periods.
export function quoteBudget({ months, customers, questions, launchA, launchB, fixedA, fixedB, rateA, rateB }, language = "en") {
  const de = language === "de"
  const answers = customers * questions
  function estimate(launch, fixed, rate) {
    const monthly = Math.round(fixed * 100) + Math.round(answers * rate * 100)
    return { monthly, total: Math.round(launch * 100) + months * monthly }
  }
  const a = estimate(launchA, fixedA, rateA)
  const b = estimate(launchB, fixedB, rateB)
  if (![a.monthly, b.monthly, a.total, b.total].every(Number.isSafeInteger))
    return de ? "Bitte prüfen Sie die Beträge." : "Check the numbers before comparing quotes."
  const money = cents => (cents / 100).toLocaleString(de ? "de-DE" : "en-US", {
    style: "currency", currency: de ? "EUR" : "USD", minimumFractionDigits: de && cents % 100 ? 2 : 0, maximumFractionDigits: 2,
  })
  const difference = a.total - b.total
  if (de) {
    const period = months === 1 ? "einem Monat" : months + " Monaten"
    return [
      "A · " + money(a.monthly) + " pro Monat\n" + money(a.total) + " gesamt",
      "B · " + money(b.monthly) + " pro Monat\n" + money(b.total) + " gesamt",
      difference === 0 ? "Nach " + period + " kosten beide gleich viel." :
        "Mit " + (difference > 0 ? "B" : "A") + " sparen Sie in " + period + " " + money(Math.abs(difference)) + ".",
    ].join("\n")
  }
  const verdict = difference === 0 ? "Both cost the same" :
    (difference > 0 ? "B" : "A") + " saves " + money(Math.abs(difference))
  return [
    "A · " + money(a.monthly) + "/month · " + money(a.total) + " total",
    "B · " + money(b.monthly) + "/month · " + money(b.total) + " total",
    verdict + " over " + months + (months === 1 ? " month." : " months."),
  ].join("\n")
}
