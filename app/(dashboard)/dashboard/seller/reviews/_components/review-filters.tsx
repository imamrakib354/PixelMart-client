import { ArrowDownUpIcon, PackageIcon, StarIcon } from "lucide-react"

import { SelectBox } from "../../../_components/filter-fields"
import { findProduct, sellerReviews } from "../../_lib/seller-demo"

/** Filter by product and rating, and sort (design only: the controls do not filter yet). */
export function ReviewFilters() {
  const reviewedIds = [...new Set(sellerReviews.map((r) => r.productId))]

  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SelectBox
        label="Filter by product"
        icon={PackageIcon}
        options={[
          { value: "", label: "All products" },
          ...reviewedIds.map((id) => ({
            value: id,
            label: findProduct(id).name,
          })),
        ]}
      />
      <SelectBox
        label="Filter by rating"
        icon={StarIcon}
        options={[
          { value: "", label: "All ratings" },
          { value: "5", label: "5 stars" },
          { value: "4", label: "4 stars" },
          { value: "3", label: "3 stars" },
          { value: "2", label: "2 stars" },
          { value: "1", label: "1 star" },
        ]}
      />
      <SelectBox
        label="Sort reviews"
        icon={ArrowDownUpIcon}
        options={[
          { value: "", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "highest", label: "Highest rating" },
          { value: "lowest", label: "Lowest rating" },
        ]}
      />
    </div>
  )
}
