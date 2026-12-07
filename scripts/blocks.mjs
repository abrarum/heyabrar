import assert from "node:assert/strict"

const formats = new Set([
  "metrics",
  "chart",
  "checklist",
  "resource",
  "before-after",
  "pros-cons",
  "architecture",
  "method",
  "assessment",
  "formula",
  "decision",
])
export function block(kind, value, esc, asset, language) {
  const german = language === "de"
  if (!formats.has(kind)) return null
  const [heading, ...lines] = value
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean)
  assert(heading && lines.length, kind + " needs a title and content")
  const rows = lines.map((line) => line.split("|").map((s) => s.trim()))
  const expect = (cols, count = rows.length) =>
    assert(
      rows.length === count &&
        rows.every((r) => r.length === cols && r.every(Boolean)),
      "Invalid " + kind + " rows",
    )
  const wrap = (body) =>
    '<div class="editorial ' +
    kind +
    '"><strong>' +
    esc(heading) +
    "</strong>" +
    body +
    "</div>"
  if (kind === "resource") {
    expect(2, 1)
    const [[path, label]] = rows
    assert(
      path.startsWith("/downloads/") && /\.(txt|pdf|csv|xlsx|zip)$/.test(path),
    )
    asset(path)
    return wrap('<a download href="' + esc(path) + '">' + esc(label) + " ↓</a>")
  }
  if (kind === "checklist" || kind === "assessment") {
    const scored = kind === "assessment"
    const items = scored ? lines.slice(0, -2) : lines
    assert(items.length)
    return wrap(
      "<div data-progress>" +
        items
          .map((t) => '<label><input type="checkbox"> ' + esc(t) + "</label>")
          .join("") +
        '<progress max="' +
        items.length +
        '" value="0"></progress><output aria-live="polite">0 / ' +
        items.length +
        "</output>" +
        (scored
          ? "<p data-partial>" +
            esc(lines.at(-2)) +
            "</p><p data-full hidden>" +
            esc(lines.at(-1)) +
            "</p>"
          : "") +
        "</div>",
    )
  }
  if (kind === "formula") {
    expect(1, 2)
    return wrap(
      "<code>" + esc(lines[0]) + "</code><p>" + esc(lines[1]) + "</p>",
    )
  }
  if (kind === "decision") {
    assert(
      !rows.at(-1).slice(1).includes("next"),
      "Final decision needs outcomes",
    )
    expect(3)
    return wrap(
      rows
        .map(
          ([q, yes, no], i) =>
            "<div data-step " +
            (i ? "hidden" : "") +
            "><p>" +
            esc(q) +
            '</p><button type="button" data-choice="' +
            esc(yes) +
            '">' + (german ? "Ja" : "Yes") + '</button> <button type="button" data-choice="' +
            esc(no) +
            '">' + (german ? "Nein" : "No") + '</button></div>',
        )
        .join("") +
        '<output aria-live="polite"></output><button type="button" data-reset>' + (german ? "Von vorn beginnen" : "Start over") + '</button>',
    )
  }
  if (kind === "chart") {
    expect(3)
    const max = Math.max(...rows.map((r) => Number(r[1])))
    assert(
      max > 0 && rows.every((r) => Number.isFinite(+r[1]) && +r[1] >= 0),
      "Invalid chart values",
    )
    return wrap(
      rows
        .map(
          ([label, n, note]) =>
            "<details><summary>" +
            esc(label) +
            " · " +
            esc(n) +
            '<span style="width:' +
            (100 * n) / max +
            '%"></span></summary>' +
            esc(note) +
            "</details>",
        )
        .join(""),
    )
  }
  expect(
    2,
    ["before-after", "pros-cons", "method"].includes(kind) ? 2 : rows.length,
  )
  if (kind === "architecture")
    return wrap(
      rows
        .map(
          ([name, detail]) =>
            "<details><summary>" +
            esc(name) +
            "</summary>" +
            esc(detail) +
            "</details>",
        )
        .join('<div aria-hidden="true">↓</div>'),
    )
  return wrap(
    "<dl>" +
      rows
        .map(
          ([name, text]) =>
            "<div><dt>" + esc(name) + "</dt><dd>" + esc(text) + "</dd></div>",
        )
        .join("") +
      "</dl>",
  )
}
