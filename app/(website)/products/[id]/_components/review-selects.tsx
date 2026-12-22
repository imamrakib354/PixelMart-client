"use client"

import type { ChangeEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

import { NativeSelect } from "@/components/ui/native-select"
import { reviewSortOptions } from "@/lib/reviews"

const periods = [
  { value: "", label: "Any time" },
  { value: "30", label: "Last 30 days" },
  { value: "90", label: "Last 3 months" },
  { value: "365", label: "Last 12 months" },
]

const selectClass =
  "[&_select]:h-10 [&_select]:rounded-xl [&_select]:border-brand-border [&_select]:bg-white [&_select]:pl-3.5 [&_select]:pr-9 [&_select]:text-sm [&_select]:font-semibold [&_select]:text-brand-midnight dark:[&_select]:bg-white"

/** The date and sort dropdowns. Choosing a value changes the URL, which loads the reviews. */
export function ReviewSelects({
  period = "",
  sort = "",
}: {
  period?: string
  sort?: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function handleChange(event: ChangeEvent<HTMLSelectElement>) {
    const params = new URLSearchParams(searchParams.toString())
    if (event.target.value) params.set(event.target.name, event.target.value)
    else params.delete(event.target.name)
    router.push(`${pathname}?${params}`, { scroll: false })
  }

  return (
    <div className="flex flex-wrap gap-2">
      <NativeSelect
        aria-label="Filter by date"
        name="period"
        value={period}
        onChange={handleChange}
        className={selectClass}
      >
        {periods.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </NativeSelect>
      <NativeSelect
        aria-label="Sort reviews"
        name="sort"
        value={sort}
        onChange={handleChange}
        className={selectClass}
      >
        {reviewSortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </NativeSelect>
    </div>
  )
}
