// Run with node display-test.cjs [path-to-playwright] [path-to-chromium].
// Both panes receive the same scripted chunks on the same clock. No model or network.
const { chromium } = require(process.argv[2] || "playwright")
const assert = require("node:assert/strict")

async function run() {
  const browser = await chromium.launch({ executablePath: process.argv[3] })
  try {
    console.log("Chromium", browser.version())
    const page = await browser.newPage()
    for (let trial = 1; trial <= 3; trial++) {
      await page.setContent("<p>Can I cancel for free?</p><p id=live></p><p id=once></p>")
      const result = await page.evaluate(async () => {
        const pieces = [
          [1000, "I checked the cancellation policy. "],
          [2000, "You can cancel for free until 6 pm today. "],
          [4000, "Open My bookings to cancel."],
        ]
        const start = performance.now()
        const observed = { live: {}, once: {} }
        let reply = ""
        for (const [at, part] of pieces) {
          await new Promise(resolve => setTimeout(resolve, at - (performance.now() - start)))
          reply += part
          document.getElementById("live").textContent = reply
          if (at === 4000) document.getElementById("once").textContent = reply
          await new Promise(requestAnimationFrame)
          for (const id of ["live", "once"]) {
            const text = document.getElementById(id).innerText
            const elapsed = Math.round(performance.now() - start)
            if (text) observed[id].first ??= elapsed
            if (text.includes("6 pm today.")) observed[id].deadline ??= elapsed
            if (text.includes("to cancel.")) observed[id].complete ??= elapsed
          }
        }
        return observed
      })
      assert(result.live.first < result.live.deadline)
      assert(result.live.deadline < result.once.deadline)
      assert(result.once.deadline === result.once.complete)
      assert(Math.abs(result.live.complete - result.once.complete) < 50)
      console.log("Trial", trial, "ms", JSON.stringify(result))
    }
  } finally {
    await browser.close()
  }
}
run().catch(error => { console.error(error); process.exitCode = 1 })
