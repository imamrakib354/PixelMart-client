import Link from "next/link"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import { exploreHref } from "../_lib/explore"
import { formatCount } from "@/lib/format"
import { cn } from "@/lib/utils"

const buttonClass =
  "inline-flex size-11 items-center justify-center rounded-xl border text-[15px] font-semibold tabular-nums transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
const idleClass =
  "border-brand-border bg-white text-brand-midnight hover:border-brand-teal/50 hover:bg-brand-tint"
const disabledClass = "border-brand-border bg-white text-brand-steel/50"

/** Pages to show: first, last, and the pages around the current one, with "gap" for "…". */
function pageList(current: number, total: number) {
  const pages = [...new Set([1, total, current - 1, current, current + 1])]
    .filter((page) => page >= 1 && page <= total)
    .sort((a, b) => a - b)
  const items: (number | "gap")[] = []
  pages.forEach((page, index) => {
    if (index > 0 && page - pages[index - 1] > 1) items.push("gap")
    items.push(page)
  })
  return items
}

/** "Showing 1–9 of 84 products" with previous, numbered and next page links (filters kept). */
export function ExplorePagination({
  page,
  limit,
  total,
  totalPages,
  params,
}: {
  page: number
  limit: number
  total: number
  totalPages: number
  params: string
}) {
  const from = (page - 1) * limit + 1
  const to = Math.min(page * limit, total)
  const pageHref = (target: number) =>
    exploreHref(params, { page: String(target) })

  return (
    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="text-[15px] text-brand-steel">
        Showing {formatCount(from)}–{formatCount(to)} of {formatCount(total)}{" "}
        {total === 1 ? "product" : "products"}
      </p>
      {totalPages > 1 && (
        <nav aria-label="Pagination">
          <ul className="flex items-center gap-2">
            <li>
              {page > 1 ? (
                <Link
                  href={pageHref(page - 1)}
                  className={cn(buttonClass, idleClass)}
                >
                  <ChevronLeftIcon aria-hidden="true" className="size-5" />
                  <span className="sr-only">Previous page</span>
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className={cn(buttonClass, disabledClass)}
                >
                  <ChevronLeftIcon aria-hidden="true" className="size-5" />
                  <span className="sr-only">Previous page</span>
                </span>
              )}
            </li>
            {pageList(page, totalPages).map((item, index) =>
              item === "gap" ? (
                <li
                  key={`gap-${index}`}
                  aria-hidden="true"
                  className="px-1 text-brand-steel"
                >
                  …
                </li>
              ) : (
                <li key={item}>
                  <Link
                    href={pageHref(item)}
                    aria-label={`Page ${item}`}
                    aria-current={item === page ? "page" : undefined}
                    className={cn(
                      buttonClass,
                      item === page
                        ? "border-brand-teal bg-brand-teal text-white shadow-[0_8px_16px_-8px_rgb(0_124_121/0.7)]"
                        : idleClass
                    )}
                  >
                    {item}
                  </Link>
                </li>
              )
            )}
            <li>
              {page < totalPages ? (
                <Link
                  href={pageHref(page + 1)}
                  className={cn(buttonClass, idleClass)}
                >
                  <ChevronRightIcon aria-hidden="true" className="size-5" />
                  <span className="sr-only">Next page</span>
                </Link>
              ) : (
                <span
                  aria-disabled="true"
                  className={cn(buttonClass, disabledClass)}
                >
                  <ChevronRightIcon aria-hidden="true" className="size-5" />
                  <span className="sr-only">Next page</span>
                </span>
              )}
            </li>
          </ul>
        </nav>
      )}
    </div>
  )
}
