"use client"

import Link from "next/link"
import { usePathname, useSearchParams } from "next/navigation"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

import type { Pagination } from "@/lib/types/adminTypes"

const buttonClass =
  "inline-flex size-10 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-midnight"
const disabledClass = `${buttonClass} cursor-not-allowed opacity-40`

/**
 * Footer of a table card: "Showing 11–15 of 128 users" and previous / next links.
 * The links change only the `page` value and keep every other filter in the URL.
 */
export function TablePagination({
  pagination,
  label,
}: {
  pagination: Pagination
  label: string
}) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const { page, limit, total, totalPages } = pagination

  const from = total === 0 ? 0 : (page - 1) * limit + 1
  const to = Math.min(page * limit, total)

  function pageHref(newPage: number) {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", String(newPage))
    return `${pathname}?${params.toString()}`
  }

  return (
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-brand-border px-4 py-4">
      <p className="text-[15px] text-brand-steel">
        {total === 0
          ? `No ${label} found`
          : `Showing ${from}–${to} of ${total} ${label}`}
      </p>
      <nav aria-label="Pagination" className="flex items-center gap-2">
        {page > 1 ? (
          <Link
            href={pageHref(page - 1)}
            aria-label="Previous page"
            className={buttonClass}
          >
            <ChevronLeftIcon aria-hidden="true" className="size-5" />
          </Link>
        ) : (
          <span aria-disabled="true" className={disabledClass}>
            <ChevronLeftIcon aria-hidden="true" className="size-5" />
          </span>
        )}
        <span
          aria-current="page"
          className="inline-flex h-10 min-w-10 items-center justify-center rounded-lg bg-brand-teal px-3 font-semibold text-white"
        >
          {page}
        </span>
        {page < totalPages ? (
          <Link
            href={pageHref(page + 1)}
            aria-label="Next page"
            className={buttonClass}
          >
            <ChevronRightIcon aria-hidden="true" className="size-5" />
          </Link>
        ) : (
          <span aria-disabled="true" className={disabledClass}>
            <ChevronRightIcon aria-hidden="true" className="size-5" />
          </span>
        )}
      </nav>
    </div>
  )
}
