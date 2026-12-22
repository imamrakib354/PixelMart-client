/** Builds "?a=1&b=2" from the values that are set (URLSearchParams encodes them). */
export function toQueryString(query: Record<string, string | undefined>) {
  const params = new URLSearchParams()
  for (const [name, value] of Object.entries(query)) {
    if (value) params.set(name, value)
  }
  const text = params.toString()
  return text ? `?${text}` : ""
}
