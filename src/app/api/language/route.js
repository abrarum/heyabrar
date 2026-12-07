export function GET(request) {
  const country = request.headers.get("cf-ipcountry")
  return Response.json(
    { suggestGerman: ["DE", "AT", "CH"].includes(country) },
    { headers: { "Cache-Control": "private, no-store" } },
  )
}
