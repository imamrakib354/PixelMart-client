import {
  BookOpenIcon,
  BrushIcon,
  CodeXmlIcon,
  LayoutGridIcon,
  LayoutTemplateIcon,
  PaletteIcon,
  PresentationIcon,
  ShapesIcon,
  TypeIcon,
  type LucideIcon,
} from "lucide-react"

import { formatBdt } from "@/lib/format"
import type { PublicProductsQuery } from "@/lib/types/productTypes"

// Explore page helpers. The URL query string is the source of truth: every filter, the sort and
// the page live there, and the API does the searching, filtering, sorting and paging.

const QUERY_KEYS: (keyof PublicProductsQuery)[] = [
  "search",
  "category",
  "minPrice",
  "maxPrice",
  "rating",
  "fileType",
  "sort",
  "page",
]

/** Reads the Explore query from the page's searchParams (first value, trimmed; "" = not set). */
export function readExploreQuery(
  params: Record<string, string | string[] | undefined>
): PublicProductsQuery {
  const query = {} as PublicProductsQuery
  for (const key of QUERY_KEYS) {
    const value = params[key]
    query[key] = (Array.isArray(value) ? value[0] : value)?.trim() ?? ""
  }
  return query
}

/** The query as a query string, without empty values (used to keep params and as a React key). */
export function toQueryString(query: PublicProductsQuery) {
  const params = new URLSearchParams()
  for (const key of QUERY_KEYS) if (query[key]) params.set(key, query[key])
  return params.toString()
}

/**
 * Explore link that keeps the current params and applies `changes` (null or "" removes a param).
 * Any change resets the page to 1 unless the change is the page itself.
 */
export function exploreHref(
  current: string,
  changes: Record<string, string | null>
) {
  const params = new URLSearchParams(current)
  if (!("page" in changes)) params.delete("page")
  for (const [key, value] of Object.entries(changes)) {
    if (value && !(key === "page" && value === "1")) params.set(key, value)
    else params.delete(key)
  }
  const queryString = params.toString()
  return queryString ? `/products?${queryString}` : "/products"
}

/** Applies the named fields of a filter form to the current params (empty fields are removed). */
export function hrefFromForm(current: string, form: FormData, keys: string[]) {
  return exploreHref(
    current,
    Object.fromEntries(
      keys.map((key) => [key, String(form.get(key) ?? "").trim() || null])
    )
  )
}

/** Category chip icons by slug (any other category gets the grid icon). */
export const categoryIcons: Record<string, LucideIcon> = {
  "website-templates": LayoutTemplateIcon,
  "ui-kits": ShapesIcon,
  "source-code": CodeXmlIcon,
  graphics: PaletteIcon,
  illustrations: BrushIcon,
  "e-books": BookOpenIcon,
  "presentation-templates": PresentationIcon,
  "fonts-icons": TypeIcon,
}
export const allCategoriesIcon = LayoutGridIcon

/** Sort choices; "newest" is the default and is not written to the URL. */
export const exploreSortOptions = [
  { value: "newest", label: "Recently added" },
  { value: "best-selling", label: "Best selling" },
  { value: "top-rated", label: "Top rated" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
]

/** Minimum-rating choices ("" = any rating). */
export const ratingOptions = [
  { value: "4.5", label: "4.5 & up", stars: 5 },
  { value: "4", label: "4.0 & up", stars: 4 },
  { value: "3.5", label: "3.5 & up", stars: 3 },
  { value: "", label: "Any rating", stars: 0 },
]

/** Quick price ranges in BDT ("" = no limit on that side). */
export const priceRanges = [
  { label: "Under ৳1,000", min: "", max: "1000" },
  { label: "৳1,000 – ৳2,500", min: "1000", max: "2500" },
  { label: "৳2,500 – ৳5,000", min: "2500", max: "5000" },
  { label: "Over ৳5,000", min: "5000", max: "" },
]

/** Short text for the active price filter, e.g. "৳500 – ৳2,000", or null when none is set. */
export function priceLabel(min: string, max: string) {
  const taka = (value: string) => formatBdt(Number(value) * 100)
  if (min && max) return `${taka(min)} – ${taka(max)}`
  if (min) return `From ${taka(min)}`
  if (max) return `Up to ${taka(max)}`
  return null
}
