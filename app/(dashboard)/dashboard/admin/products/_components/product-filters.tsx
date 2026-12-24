"use client"

import type { FormEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import {
  ArrowDownUpIcon,
  CalendarDaysIcon,
  LayoutGridIcon,
  SearchIcon,
} from "lucide-react"

import { NativeSelect } from "@/components/ui/native-select"
import type { Category } from "@/lib/types/productTypes"

const selectClass =
  "w-full sm:w-auto [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-input [&_select]:bg-field [&_select]:pl-11 [&_select]:text-base [&_select]:text-foreground [&_svg]:size-5 [&_svg]:text-foreground"

const iconClass =
  "pointer-events-none absolute top-1/2 left-4 z-10 size-5 -translate-y-1/2 text-foreground"

const dateClass =
  "h-full min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none sm:w-[8.5rem] sm:flex-none"

/** Search, category, submitted date range and sort. They read and write the URL query string. */
export function ProductFilters({ categories }: { categories: Category[] }) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const dateFrom = searchParams.get("dateFrom") ?? ""
  const dateTo = searchParams.get("dateTo") ?? ""

  // Changes one filter, keeps the others, and goes back to page 1. An empty value removes it.
  function updateFilter(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(name, value)
    } else {
      params.delete(name)
    }
    params.delete("page")

    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }

  // Search runs when the admin presses Enter.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    updateFilter("search", String(formData.get("search") ?? "").trim())
  }

  return (
    // The key resets the fields to the URL values after back / forward navigation.
    <form
      key={searchParams.toString()}
      role="search"
      onSubmit={handleSearch}
      className="flex flex-wrap gap-3"
    >
      <label className="relative block w-full xl:w-auto xl:flex-1">
        <span className="sr-only">Search products or sellers</span>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          name="search"
          defaultValue={searchParams.get("search") ?? ""}
          placeholder="Search products or sellers"
          className="h-12 w-full rounded-lg border border-input bg-field pr-4 pl-12 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/20"
        />
      </label>

      <div className="relative w-full sm:w-auto">
        <LayoutGridIcon aria-hidden="true" className={iconClass} />
        <NativeSelect
          aria-label="Filter by category"
          defaultValue={searchParams.get("category") ?? ""}
          onChange={(event) => updateFilter("category", event.target.value)}
          className={selectClass}
        >
          <option value="">All categories</option>
          {categories.map((category) => (
            <option key={category.id} value={category.slug}>
              {category.name}
            </option>
          ))}
        </NativeSelect>
      </div>

      <div className="flex h-12 w-full items-center gap-2 rounded-lg border border-input bg-field px-4 focus-within:border-primary focus-within:ring-3 focus-within:ring-ring/20 sm:w-auto">
        <CalendarDaysIcon
          aria-hidden="true"
          className="size-5 shrink-0 text-foreground"
        />
        <input
          type="date"
          aria-label="Submitted from"
          defaultValue={dateFrom}
          max={dateTo || undefined}
          onChange={(event) => updateFilter("dateFrom", event.target.value)}
          className={dateClass}
        />
        <span aria-hidden="true" className="text-muted-foreground">
          –
        </span>
        <input
          type="date"
          aria-label="Submitted to"
          defaultValue={dateTo}
          min={dateFrom || undefined}
          onChange={(event) => updateFilter("dateTo", event.target.value)}
          className={dateClass}
        />
      </div>

      <div className="relative w-full sm:w-auto">
        <ArrowDownUpIcon aria-hidden="true" className={iconClass} />
        <NativeSelect
          aria-label="Sort products"
          defaultValue={searchParams.get("sort") ?? ""}
          onChange={(event) => updateFilter("sort", event.target.value)}
          className={selectClass}
        >
          <option value="">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
        </NativeSelect>
      </div>
    </form>
  )
}
