// Reading the URL of the list pages, and the date ranges their pickers stand for.
import { redirect } from "next/navigation"

import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery, Pagination } from "@/lib/types/orderTypes"

export type PageSearchParams = Promise<
  Record<string, string | string[] | undefined>
>

/** The URL values that are single strings. */
export async function readParams(searchParams: PageSearchParams) {
  const values: ListQuery = {}
  for (const [name, value] of Object.entries(await searchParams)) {
    if (typeof value === "string") values[name] = value
  }
  return values
}

/** Today in Bangladesh, as "2026-12-22". */
export function today() {
  return new Date(Date.now() + 6 * 60 * 60 * 1000).toISOString().slice(0, 10)
}

/** The "from" date of a date preset (7d, 30d, year). Nothing for "Any date". */
export function presetDates(preset: string | undefined): ListQuery {
  if (preset === "year") return { from: `${today().slice(0, 4)}-01-01` }
  const days = preset === "7d" ? 7 : preset === "30d" ? 30 : 0
  if (!days) return {}
  const start = Date.parse(today()) - (days - 1) * 24 * 60 * 60 * 1000
  return { from: new Date(start).toISOString().slice(0, 10) }
}

/** The first and last day of a "2026-12" month. */
export function monthDates(month: string) {
  const [year, number] = month.split("-").map(Number)
  const lastDay = new Date(Date.UTC(year, number, 0)).getUTCDate()
  return { from: `${month}-01`, to: `${month}-${lastDay}` }
}

/** "December" or "December 2026". */
export function monthName(month: string, withYear = true) {
  return new Date(`${month}-15T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    ...(withYear ? { year: "numeric" } : {}),
    timeZone: "UTC",
  })
}

/** A page number past the end (for example from an old link) goes to the last page. */
export function redirectPastEnd(
  pathname: string,
  params: ListQuery,
  { page, totalPages }: Pagination
) {
  if (totalPages > 0 && page > totalPages) {
    redirect(
      `${pathname}${toQueryString({ ...params, page: String(totalPages) })}`
    )
  }
}
