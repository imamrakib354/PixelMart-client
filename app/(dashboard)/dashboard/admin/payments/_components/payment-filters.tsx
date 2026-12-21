import { CalendarDaysIcon } from "lucide-react"

import { SearchBox, SelectBox } from "../../../_components/filter-fields"

/** Search by transaction ID and date range (design only: nothing filters yet). */
export function PaymentFilters() {
  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SearchBox
        label="Search by transaction ID"
        placeholder="Search by transaction ID"
      />
      <SelectBox
        label="Filter by date"
        icon={CalendarDaysIcon}
        options={[
          { value: "", label: "Any date" },
          { value: "7d", label: "Last 7 days" },
          { value: "30d", label: "Last 30 days" },
          { value: "year", label: "This year" },
        ]}
      />
    </div>
  )
}
