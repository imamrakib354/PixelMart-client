import { ShieldCheckIcon } from "lucide-react"

import { ProductThumb } from "../../../_components/product-thumb"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { TablePagination } from "../../../_components/table-pagination"
import { shortOrderId } from "../../../_lib/order-status"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import type { Pagination, SaleRow, SaleTotals } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

const money = "text-right tabular-nums whitespace-nowrap"

/** Verified paid order items with gross sale, 10% commission and net earnings. */
export function SalesTable({
  items,
  totals,
  pagination,
}: {
  items: SaleRow[]
  /** Every item the filters match, not only this page. */
  totals: SaleTotals
  pagination: Pagination
}) {
  return (
    <section
      aria-labelledby="orders-heading"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldCheckIcon aria-hidden="true" className="size-6" />
          </span>
          <div>
            <h2
              id="orders-heading"
              className="font-display text-xl font-extrabold text-brand-midnight"
            >
              Verified paid orders
            </h2>
            <p className="text-[15px] text-brand-steel">
              Only successfully paid orders for your own products are listed.
            </p>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto border-t border-brand-border">
        <table className="w-full min-w-[900px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                Order ID
              </th>
              <th scope="col" className={thClass}>
                Product
              </th>
              <th scope="col" className={thClass}>
                Purchase date
              </th>
              <th scope="col" className={cn(thClass, "text-center")}>
                Qty
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Gross sale
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Commission (10%)
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Net earnings
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {items.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-12 text-center text-brand-steel"
                >
                  No verified sales for this month and these filters.
                </td>
              </tr>
            )}
            {items.map((item) => (
              <tr
                key={`${item.orderId}-${item.productId}`}
                className="transition-colors hover:bg-brand-porcelain/60"
              >
                <td
                  title={item.orderId}
                  className={cn(tdClass, "font-semibold whitespace-nowrap")}
                >
                  {shortOrderId(item.orderId)}
                </td>
                <td className={cn(tdClass, "min-w-[230px]")}>
                  <div className="flex items-center gap-3.5">
                    <ProductThumb
                      src={item.thumbnailUrl}
                      className="h-[46px] w-[62px]"
                    />
                    <div className="min-w-0">
                      <p className="font-bold">{item.name}</p>
                      <p className="text-sm text-brand-steel">
                        {item.fileType.toUpperCase()}
                      </p>
                    </div>
                  </div>
                </td>
                <td className={cn(tdClass, "whitespace-nowrap")}>
                  {formatDate(item.paidAt)}
                  <span className="block text-sm text-brand-steel">
                    {formatTime(item.paidAt)}
                  </span>
                </td>
                <td className={cn(tdClass, "text-center tabular-nums")}>
                  {item.quantity}
                </td>
                <td className={cn(tdClass, money)}>
                  {formatBdt(item.grossPaisa)}
                </td>
                <td className={cn(tdClass, money, "text-brand-steel")}>
                  −{formatBdt(item.commissionPaisa)}
                </td>
                <td
                  className={cn(
                    tdClass,
                    money,
                    "font-bold text-brand-teal-hover"
                  )}
                >
                  {formatBdt(item.earningsPaisa)}
                </td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr className="border-t-2 border-brand-border bg-brand-tint/50">
              <th
                scope="row"
                colSpan={4}
                className={cn(thClass, "text-brand-steel")}
              >
                Total of all {totals.items} matching items
              </th>
              <td className={cn(tdClass, money, "font-bold")}>
                {formatBdt(totals.grossPaisa)}
              </td>
              <td className={cn(tdClass, money, "font-bold text-brand-steel")}>
                −{formatBdt(totals.commissionPaisa)}
              </td>
              <td
                className={cn(
                  tdClass,
                  money,
                  "font-extrabold text-brand-teal-hover"
                )}
              >
                {formatBdt(totals.earningsPaisa)}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <TablePagination pagination={pagination} label="items" />
    </section>
  )
}
