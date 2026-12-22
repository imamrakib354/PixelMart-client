import { ArrowDownUpIcon, LayoutGridIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { Category } from "@/lib/types/productTypes"

/** Search, category and sort. They read and write the URL. */
export function ProductFilters({
  params,
  categories,
}: {
  params: ListQuery
  categories: Category[]
}) {
  return (
    <FilterBar>
      <SearchBox
        label="Search your products"
        placeholder="Search your products"
        defaultValue={params.search}
      />
      <SelectBox
        name="category"
        defaultValue={params.category}
        label="Filter by category"
        icon={LayoutGridIcon}
        options={[
          { value: "", label: "All categories" },
          ...categories.map(({ slug, name }) => ({
            value: slug,
            label: name,
          })),
        ]}
      />
      <SelectBox
        name="sort"
        defaultValue={params.sort}
        label="Sort products"
        icon={ArrowDownUpIcon}
        options={[
          { value: "", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "sales", label: "Most sales" },
          { value: "price-asc", label: "Price: low to high" },
          { value: "price-desc", label: "Price: high to low" },
        ]}
      />
    </FilterBar>
  )
}
