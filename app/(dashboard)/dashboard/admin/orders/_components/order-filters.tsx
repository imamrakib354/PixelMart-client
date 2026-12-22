import { ArrowDownUpIcon, CalendarDaysIcon, ListFilterIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import { orderStatusLabels } from "../../../_lib/order-status"
import type { ListQuery } from "@/lib/types/orderTypes"

/** Search by order ID or buyer email, status, date range and sort. They read and write the URL. */
export function OrderFilters({ params }: { params: ListQuery }) {
  return (
    <FilterBar>
      <SearchBox
        label="Search by order ID or buyer email"
        placeholder="Search by order ID or buyer email"
        defaultValue={params.search}
      />
      <SelectBox
        name="status"
        defaultValue={params.status}
        label="Filter by status"
        icon={ListFilterIcon}
        options={[
          { value: "", label: "All statuses" },
          ...Object.entries(orderStatusLabels).map(([value, label]) => ({
            value,
            label,
          })),
        ]}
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
      <SelectBox
        name="sort"
        defaultValue={params.sort}
        label="Sort orders"
        icon={ArrowDownUpIcon}
        options={[
          { value: "", label: "Newest first" },
          { value: "oldest", label: "Oldest first" },
          { value: "total", label: "Highest total" },
        ]}
      />
    </FilterBar>
  )
}
