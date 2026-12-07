import { germanPath } from "./german-routes.mjs"
export function languagesFor(en) {
  return { en, de: germanPath(en), "x-default": en }
}

export function blogLanguages(path, pairs) {
  const other = pairs[path]
  if (!other) return undefined
  const [en, de] = path.startsWith("/de/") ? [other, path] : [path, other]
  return { en, de, "x-default": en }
}
