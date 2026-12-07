import { redirects } from "./src/lib/german-routes.mjs"

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() { return redirects },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
}

export default nextConfig
