"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { ArrowUpDownIcon, ChevronDownIcon } from "lucide-react"

import { exploreHref, exploreSortOptions } from "../_lib/explore"

/** "Sort by" dropdown; writes `sort` to the URL ("newest" is the default) and resets the page. */
export function SortSelect({ value }: { value: string }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const current = exploreSortOptions.some((option) => option.value === value)
    ? value
    : "newest"

  return (
    <div className="flex items-center gap-3 text-[15px] text-brand-steel">
      <label htmlFor="explore-sort" className="hidden sm:inline">
        Sort by
      </label>
      <div className="relative flex-1 sm:flex-none">
        <ArrowUpDownIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3.5 size-[18px] -translate-y-1/2 text-brand-steel"
        />
        <select
          id="explore-sort"
          aria-label="Sort products"
          defaultValue={current}
          onChange={(event) =>
            router.push(
              exploreHref(searchParams.toString(), {
                sort:
                  event.target.value === "newest" ? null : event.target.value,
              })
            )
          }
          className="h-12 w-full min-w-[12rem] appearance-none rounded-xl border border-brand-border bg-white pr-10 pl-10 text-[15px] font-medium text-brand-midnight [color-scheme:light] transition-colors outline-none hover:border-brand-teal/50 focus-visible:border-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal/30"
        >
          {exploreSortOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDownIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-brand-steel"
        />
      </div>
    </div>
  )
}
