import { defineConfig, globalIgnores } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"

export default defineConfig([
  ...nextVitals,
  globalIgnores(["src/generated-de/**", ".next/**", ".open-next/**", ".wrangler/**", "node_modules/**"]),
])
