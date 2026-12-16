import { getCloudflareContext } from "@opennextjs/cloudflare"
import { getWorkBySlug } from "@/lib/work"
import { recordView } from "@/lib/upworkViews.mjs"

export function POST(request) {
  const { env } = getCloudflareContext()
  const recorded = recordView(request.headers, getWorkBySlug, env.UPWORK_VIEWS)
  return new Response(null, { status: recorded ? 204 : 400 })
}
