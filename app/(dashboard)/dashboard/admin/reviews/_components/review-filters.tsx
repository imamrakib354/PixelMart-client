import { ArrowDownUpIcon, StarIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import { ratingFilterOptions, reviewSortOptions } from "@/lib/reviews"
import type { ListQuery } from "@/lib/types/orderTypes"

/** Search by reviewer or product, filter by rating, and sort. They read and write the URL. */
export function ReviewFilters({ params }: { params: ListQuery }) {
  return (
    <FilterBar>
      <SearchBox
        label="Search by reviewer or product"
        placeholder="Search by reviewer or product"
        defaultValue={params.search}
      />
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
