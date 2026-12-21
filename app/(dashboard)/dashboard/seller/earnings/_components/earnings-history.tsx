import { ProductThumb } from "../../../_components/product-thumb"
import {
  findProduct,
  splitSale,
  statementRows,
  type EarningsStatement,
} from "../../_lib/seller-demo"
import { tdClass, thClass } from "../../../_components/dashboard-styles"
import { TablePagination } from "../../../_components/table-pagination"
import { formatBdt, formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

const money = "text-right tabular-nums whitespace-nowrap"

/** Earnings history of the chosen month: each verified paid order item with its split. */
export function EarningsHistory({
  statement,
}: {
  statement: EarningsStatement
}) {
  const rows = statementRows(statement.key)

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
            {rows.map((row, index) => {
              const product = findProduct(row.productId)
              const { commission, net } = splitSale(row.grossPaisa)
              return (
                <tr
                  key={`${row.paidAt}-${index}`}
                  className="transition-colors hover:bg-brand-porcelain/60"
                >
                  <td className={cn(tdClass, "whitespace-nowrap")}>
                    {formatDate(row.paidAt)}
                  </td>
                  <td className={tdClass}>
                    <div className="flex items-center gap-3">
                      <ProductThumb
                        src={product.image}
                        className="h-[38px] w-[50px]"
                      />
                      <span className="font-semibold">{product.name}</span>
                    </div>
                  </td>
                  <td className={cn(tdClass, money)}>
                    {formatBdt(row.grossPaisa)}
                  </td>
                  <td className={cn(tdClass, money, "text-brand-steel")}>
                    −{formatBdt(commission)}
                  </td>
                  <td
                    className={cn(
                      tdClass,
                      money,
                      "font-bold text-brand-teal-hover"
                    )}
                  >
                    {formatBdt(net)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
      <TablePagination
        pagination={{
          page: 1,
          limit: rows.length,
          total: statement.orders,
          totalPages: Math.ceil(statement.orders / rows.length),
        }}
        label="orders"
      />
    </section>
  )
}
