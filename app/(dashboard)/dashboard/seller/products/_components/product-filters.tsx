import { ArrowDownUpIcon, LayoutGridIcon } from "lucide-react"

import { SearchBox, SelectBox } from "../../../_components/filter-fields"

/** Search, category and sort (design only: the controls do not filter yet). */
export function ProductFilters() {
  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SearchBox
        label="Search your products"
        placeholder="Search your products"
      />
      <SelectBox
        label="Filter by category"
        icon={LayoutGridIcon}
        options={[
          { value: "", label: "All categories" },
          { value: "ui-kits", label: "UI Kits" },
          { value: "website-templates", label: "Website Templates" },
          { value: "source-code", label: "Source Code" },
          { value: "graphics", label: "Graphics" },
          { value: "e-books", label: "E-books" },
          { value: "presentation-templates", label: "Presentation Templates" },
        ]}
      />
      <SelectBox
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
    </div>
  )
}
