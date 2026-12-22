import { ArrowDownUpIcon, StarIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SelectBox } from "../../../_components/filter-fields"
import { ratingFilterOptions, reviewSortOptions } from "@/lib/reviews"
import type { ListQuery } from "@/lib/types/orderTypes"

/** Filter by rating, and sort. The product is chosen in the list on the left. */
export function ReviewFilters({ params }: { params: ListQuery }) {
  return (
    <FilterBar className="w-full gap-2 sm:w-auto">
      <SelectBox
        name="rating"
        label="Filter by rating"
        icon={StarIcon}
        options={ratingFilterOptions}
        defaultValue={params.rating}
      />
      <SelectBox
        name="sort"
        label="Sort reviews"
        icon={ArrowDownUpIcon}
        options={reviewSortOptions}
        defaultValue={params.sort}
      />
    </FilterBar>
  )
}
