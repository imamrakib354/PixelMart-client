import { BanknoteIcon, FileArchiveIcon, StarIcon } from "lucide-react"

import { FileTypeFields } from "./file-type-fields"
import { FilterPopover } from "./filter-popover"
import { KeywordSearch } from "./keyword-search"
import { MobileFilters } from "./mobile-filters"
import { PriceFields } from "./price-fields"
import { RatingFields } from "./rating-fields"
import { SortSelect } from "./sort-select"
import { priceLabel, ratingOptions } from "../_lib/explore"
import type { PublicProductsQuery } from "@/lib/types/productTypes"

/**
 * Keyword search and filter row: price, rating and file type panels from `sm` up, one Filters drawer on phones, and
 * the sort dropdown. Keyed by the query string so every field shows the current URL values.
 */
export function FilterBar({
  query,
  params,
}: {
  query: PublicProductsQuery
  params: string
}) {
  const price = priceLabel(query.minPrice, query.maxPrice)
  const rating =
    ratingOptions.find(
      (option) => option.value && option.value === query.rating
    )?.label ?? null
  const fileType = query.fileType ? query.fileType.toUpperCase() : null
  const activeCount = [price, rating, fileType].filter(Boolean).length

  return (
    <div
      key={params}
      className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
    >
      <KeywordSearch keyword={query.search} params={params} />
      <div className="hidden flex-wrap gap-2.5 sm:flex">
        <FilterPopover
          label="Price range"
          icon={<BanknoteIcon />}
          activeLabel={price}
          keys={["minPrice", "maxPrice"]}
        >
          <PriceFields
            min={query.minPrice}
            max={query.maxPrice}
            params={params}
          />
        </FilterPopover>
        <FilterPopover
          label="Rating"
          icon={<StarIcon />}
          activeLabel={rating}
          keys={["rating"]}
        >
          <RatingFields value={query.rating} />
        </FilterPopover>
        <FilterPopover
          label="File type"
          icon={<FileArchiveIcon />}
          activeLabel={fileType}
          keys={["fileType"]}
        >
          <FileTypeFields value={query.fileType} />
        </FilterPopover>
      </div>

      <div className="flex gap-3 sm:ml-auto">
        <div className="flex flex-1 sm:hidden">
          <MobileFilters
            minPrice={query.minPrice}
            maxPrice={query.maxPrice}
            rating={query.rating}
            fileType={query.fileType}
            params={params}
            activeCount={activeCount}
          />
        </div>
        <div className="flex-1 sm:flex-none">
          <SortSelect value={query.sort} />
        </div>
      </div>
    </div>
  )
}
