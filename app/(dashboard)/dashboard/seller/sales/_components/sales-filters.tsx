import { ArrowDownUpIcon, PackageIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import type { ListQuery } from "@/lib/types/orderTypes"

/** Search by order ID or product, product filter and sort. They read and write the URL. */
export function SalesFilters({
  params,
  products,
}: {
  params: ListQuery
  products: { id: string; name: string }[]
}) {
  return (
    <FilterBar>
      <SearchBox
        label="Search by order ID or product"
        placeholder="Search by order ID or product"
        defaultValue={params.search}
      />
      <SelectBox
        name="productId"
        defaultValue={params.productId}
        label="Filter by product"
        icon={PackageIcon}
        options={[
          { value: "", label: "All products" },
          ...products.map((product) => ({
            value: product.id,
            label: product.name,
          })),
        ]}
      />
      <SelectBox
        name="sort"
        defaultValue={params.sort}
        label="Sort sales"
        icon={ArrowDownUpIcon}
        options={[
          { value: "", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "gross-desc", label: "Highest sale" },
        ]}
      />
    </FilterBar>
  )
}
