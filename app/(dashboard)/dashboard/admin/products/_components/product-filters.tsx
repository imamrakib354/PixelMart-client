import {
  ArrowDownUpIcon,
  CalendarDaysIcon,
  LayoutGridIcon,
  SearchIcon,
} from "lucide-react"

import { NativeSelect } from "@/components/ui/native-select"

const selectClass =
  "w-full sm:w-auto [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-brand-border [&_select]:bg-white [&_select]:pl-11 [&_select]:text-base [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"

const iconClass =
  "pointer-events-none absolute top-1/2 left-4 z-10 size-5 -translate-y-1/2 text-brand-midnight"

/** Search box, category, date range and sort (not connected yet). */
export function ProductFilters() {
  return (
    <div className="flex flex-wrap gap-3">
      <label className="relative block w-full xl:w-auto xl:flex-1">
        <span className="sr-only">Search products or sellers</span>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand-steel"
        />
        <input
          type="search"
          placeholder="Search products or sellers"
          className="h-12 w-full rounded-lg border border-brand-border bg-white pr-4 pl-12 text-base text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20"
        />
      </label>

      <div className="relative">
        <LayoutGridIcon aria-hidden="true" className={iconClass} />
        <NativeSelect aria-label="Filter by category" className={selectClass}>
          <option>All categories</option>
          <option>Website Templates</option>
          <option>UI Kits</option>
          <option>Illustrations</option>
          <option>E-books</option>
        </NativeSelect>
      </div>

      <div className="relative">
        <CalendarDaysIcon aria-hidden="true" className={iconClass} />
        <NativeSelect aria-label="Filter by date range" className={selectClass}>
          <option>Date range</option>
          <option>Last 7 days</option>
          <option>Last 30 days</option>
          <option>Last 90 days</option>
        </NativeSelect>
      </div>

      <div className="relative">
        <ArrowDownUpIcon aria-hidden="true" className={iconClass} />
        <NativeSelect aria-label="Sort products" className={selectClass}>
          <option>Oldest first</option>
          <option>Newest first</option>
        </NativeSelect>
      </div>
    </div>
  )
}
