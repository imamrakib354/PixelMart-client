import { ArrowDownUpIcon, StarIcon } from "lucide-react"

import { SearchBox, SelectBox } from "../../../_components/filter-fields"

/** Search, rating and sort (design only: nothing filters yet). */
export function ReviewFilters() {
  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SearchBox
        label="Search by reviewer or product"
        placeholder="Search by reviewer or product"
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
          { value: "lowest", label: "Lowest rating" },
        ]}
      />
    </div>
  )
}
