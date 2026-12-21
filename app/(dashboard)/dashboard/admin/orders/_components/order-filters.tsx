import { ArrowDownUpIcon, CalendarDaysIcon, ListFilterIcon } from "lucide-react"

import { SearchBox, SelectBox } from "../../../_components/filter-fields"

/** Search by order ID or buyer email, status, date range and sort (design only: nothing filters yet). */
export function OrderFilters() {
  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SearchBox
        label="Search by order ID or buyer email"
        placeholder="Search by order ID or buyer email"
      />
      <SelectBox
        label="Filter by status"
        icon={ListFilterIcon}
        options={[
          { value: "", label: "All statuses" },
          { value: "completed", label: "Completed" },
          { value: "processing", label: "Processing" },
          { value: "cancelled", label: "Cancelled" },
        ]}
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
      <SelectBox
        label="Sort orders"
        icon={ArrowDownUpIcon}
        options={[
          { value: "", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "total", label: "Highest total" },
        ]}
      />
    </div>
  )
}
