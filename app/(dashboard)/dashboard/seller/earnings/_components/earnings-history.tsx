import { ProductThumb } from "../../../_components/product-thumb"
import { tdClass, thClass } from "../../../_components/dashboard-styles"
import { TablePagination } from "../../../_components/table-pagination"
import { shortOrderId } from "../../../_lib/order-status"
import { formatBdt, formatDate } from "@/lib/format"
import type { Pagination, SaleRow } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

const money = "text-right tabular-nums whitespace-nowrap"

/** Earnings history of the chosen month: each verified paid order item with its split. */
export function EarningsHistory({
  rows,
  pagination,
}: {
  rows: SaleRow[]
  pagination: Pagination
}) {
  return (
    <section
      aria-labelledby="history-heading"
      className="overflow-hidden rounded-xl border border-brand-border"
    >
      <h3
        id="history-heading"
        className="px-4 py-3.5 font-display text-lg font-extrabold text-brand-midnight"
      >
        Earnings history
      </h3>
      <div className="overflow-x-auto border-t border-brand-border">
        <table className="w-full min-w-[580px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60 [&_th]:whitespace-nowrap">
            <tr>
              <th scope="col" className={thClass}>
                Date
              </th>
              <th scope="col" className={thClass}>
                Product
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Gross sales
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Commission
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Net earnings
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {rows.map((row) => (
              <tr
                key={`${row.orderId}-${row.productId}`}
                className="transition-colors hover:bg-brand-porcelain/60"
              >
                <td className={cn(tdClass, "whitespace-nowrap")}>
                  {formatDate(row.paidAt)}
                  <span className="block text-sm text-brand-steel">
                    {shortOrderId(row.orderId)}
                  </span>
                </td>
                <td className={tdClass}>
                  <div className="flex items-center gap-3">
                    <ProductThumb
                      src={row.thumbnailUrl}
                      className="h-[38px] w-[50px]"
                    />
                    <span className="font-semibold">{row.name}</span>
                  </div>
                </td>
                <td className={cn(tdClass, money)}>
                  {formatBdt(row.grossPaisa)}
                </td>
                <td className={cn(tdClass, money, "text-brand-steel")}>
                  −{formatBdt(row.commissionPaisa)}
                </td>
                <td
                  className={cn(
                    tdClass,
                    money,
                    "font-bold text-brand-teal-hover"
                  )}
                >
                  {formatBdt(row.earningsPaisa)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <TablePagination pagination={pagination} label="sales" />
    </section>
  )
}
