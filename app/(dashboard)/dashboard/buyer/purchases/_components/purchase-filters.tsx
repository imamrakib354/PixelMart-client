import { CalendarDaysIcon, CreditCardIcon, ListFilterIcon } from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SearchBox, SelectBox } from "../../../_components/filter-fields"
import {
  orderStatusLabels,
  paymentStatusLabels,
} from "../../../_lib/order-status"
import type { ListQuery } from "@/lib/types/orderTypes"

const toOptions = (labels: Record<string, string>) =>
  Object.entries(labels).map(([value, label]) => ({ value, label }))

/** Search, payment, order status and date range. They read and write the URL. */
export function PurchaseFilters({ params }: { params: ListQuery }) {
  return (
    <FilterBar>
      <SearchBox
        label="Search orders or products"
        placeholder="Search orders or products"
        defaultValue={params.search}
      />
      <SelectBox
        name="payment"
        defaultValue={params.payment}
        label="Filter by payment"
        icon={CreditCardIcon}
        options={[
          { value: "", label: "All payments" },
          ...toOptions(paymentStatusLabels),
        ]}
      />
      <SelectBox
        name="status"
        defaultValue={params.status}
        label="Filter by order status"
        icon={ListFilterIcon}
        options={[
          { value: "", label: "All statuses" },
          ...toOptions(orderStatusLabels),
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
    </FilterBar>
  )
}
