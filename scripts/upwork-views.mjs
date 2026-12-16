import { WORK } from "../src/lib/work.js"

const days = Number(process.argv[2] ?? 30)
const { CLOUDFLARE_ACCOUNT_ID: account, CLOUDFLARE_API_TOKEN: token } = process.env

if (!Number.isInteger(days) || days < 1 || days > 90) {
  throw new Error("Enter a reporting period between 1 and 90 days.")
}
if (!/^[a-f0-9]{32}$/i.test(account) || !token) {
  throw new Error("Set CLOUDFLARE_ACCOUNT_ID and a read-only CLOUDFLARE_API_TOKEN for Account Analytics.")
}

const response = await fetch(
  "https://api.cloudflare.com/client/v4/accounts/" + account + "/analytics_engine/sql",
  {
    method: "POST",
    headers: { Authorization: "Bearer " + token },
    body: `SELECT blob1 AS slug, blob2 AS source, SUM(_sample_interval) AS views
           FROM heyabrar_upwork_views
           WHERE timestamp >= NOW() - INTERVAL '${days}' DAY
           GROUP BY slug, source FORMAT JSON`,
  },
)
if (!response.ok) {
  throw new Error("Analytics query failed (HTTP " + response.status +
    "). Check account access and that the first view has created the dataset.")
}
const { data } = await response.json()
const rows = WORK.map(({ slug, shortTitle }) => {
  const counts = { upwork: 0, unknown: 0, other: 0, internal: 0 }
  for (const row of data) {
    if (row.slug === slug && Object.hasOwn(counts, row.source)) counts[row.source] += Number(row.views)
  }
  return { project: shortTitle, ...counts, total: Object.values(counts).reduce((a, b) => a + b, 0) }
})
console.log("Case study views in the last " + days + " days")
console.table(rows.sort((a, b) => b.total - a.total))
console.log("Upwork means an Upwork referrer was present. Unknown includes direct links and hidden referrers.")
console.log("Internal includes browsing between studies, reloads and history navigation.")
