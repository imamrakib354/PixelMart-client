import { ArrowDownUpIcon, PackageIcon } from "lucide-react"

import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import { sellerProducts } from "../../_lib/seller-demo"

/** Search by order ID or product, product filter and sort (design only). */
export function SalesFilters() {
  const sold = sellerProducts.filter((product) => product.sales > 0)

  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SearchBox
        label="Search by order ID or product"
        placeholder="Search by order ID or product"
      />
      <SelectBox
        label="Filter by product"
        icon={PackageIcon}
        options={[
          { value: "", label: "All products" },
          ...sold.map((product) => ({
            value: product.id,
            label: product.name,
          })),
        ]}
      />
      <SelectBox
        label="Sort sales"
        icon={ArrowDownUpIcon}
        options={[
          { value: "", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "gross-desc", label: "Highest sale" },
        ]}
      />
    </div>
  )
}
