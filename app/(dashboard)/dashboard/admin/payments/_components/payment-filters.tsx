import { CalendarDaysIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import type { ListQuery } from "@/lib/types/orderTypes"

/** Search by transaction ID and date range. They read and write the URL. */
export function PaymentFilters({ params }: { params: ListQuery }) {
  return (
    <FilterBar>
      <SearchBox
        label="Search by transaction ID"
        placeholder="Search by transaction ID"
        defaultValue={params.search}
      />
      <SelectBox
        name="date"
        defaultValue={params.date}
        label="Filter by date"
        icon={CalendarDaysIcon}
        options={[
          { value: "", label: "Any date" },
          { value: "7d", label: "Last 7 days" },
          { value: "30d", label: "Last 30 days" },
          { value: "year", label: "This year" },
        ]}
      />
    </FilterBar>
  )
}
