import { CalendarDaysIcon, CreditCardIcon, ListFilterIcon } from "lucide-react"

import { SearchBox, SelectBox } from "../../../_components/filter-fields"

/** Search, payment, status and date range (design only: the controls do not filter yet). */
export function PurchaseFilters() {
  return (
    <div role="search" className="flex flex-wrap gap-3">
      <SearchBox
        label="Search orders or products"
        placeholder="Search orders or products"
      />
      <SelectBox
        label="Filter by payment"
        icon={CreditCardIcon}
        options={[
          { value: "", label: "All payments" },
          { value: "paid", label: "Paid" },
          { value: "pending", label: "Pending" },
          { value: "failed", label: "Failed" },
        ]}
      />
      <SelectBox
        label="Filter by order status"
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
    </div>
  )
}
