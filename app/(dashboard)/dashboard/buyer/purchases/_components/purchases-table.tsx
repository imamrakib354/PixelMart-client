"use client"

import { Fragment, useState } from "react"
import { ChevronDownIcon } from "lucide-react"

import { PurchaseDetails } from "./purchase-details"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { OrderProducts } from "../../../_components/order-products"
import { OrderStatusPill } from "../../../_components/order-status-pill"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { TablePagination } from "../../../_components/table-pagination"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import {
  buyerOrders,
  buyerSummary,
  orderTotal,
} from "../../../_lib/demo-orders"
import { formatBdt, formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

const COLUMNS = 7

/** The buyer's orders. One order can be opened at a time to show its products and transaction. */
export function PurchasesTable() {
  const [openId, setOpenId] = useState<string | null>(
    buyerOrders.find((order) => order.status === "completed")?.id ?? null
  )

  return (
    <section
      aria-label="Your orders"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <div className="@container overflow-x-auto">
        <table className="w-full min-w-[880px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                Order ID
              </th>
              <th scope="col" className={thClass}>
                Purchase date
              </th>
              <th scope="col" className={thClass}>
                Products
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Total
              </th>
              <th scope="col" className={thClass}>
                Payment status
              </th>
              <th scope="col" className={thClass}>
                Order status
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {buyerOrders.map((order) => {
              const open = order.id === openId
              return (
                <Fragment key={order.id}>
                  <tr
                    onClick={() => setOpenId(open ? null : order.id)}
                    className={cn(
                      "cursor-pointer transition-colors",
                      open ? "bg-brand-tint/60" : "hover:bg-brand-porcelain/60"
                    )}
                  >
                    <td className={cn(tdClass, "font-bold whitespace-nowrap")}>
                      {order.id}
                    </td>
                    <td className={cn(tdClass, "whitespace-nowrap")}>
                      {formatDate(order.placedAt)}
                    </td>
                    <td className={cn(tdClass, "min-w-[250px]")}>
                      <OrderProducts
                        products={order.items.map((line) =>
                          findDemoProduct(line.productId)
                        )}
                      />
                    </td>
                    <td
                      className={cn(
                        tdClass,
                        "text-right font-bold whitespace-nowrap tabular-nums"
                      )}
                    >
                      {formatBdt(orderTotal(order))}
                    </td>
                    <td className={tdClass}>
                      <PaymentStatusPill status={order.payment.status} />
                    </td>
                    <td className={tdClass}>
                      <OrderStatusPill status={order.status} />
                    </td>
                    <td className={cn(tdClass, "text-right")}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`details-${order.id.slice(1)}`}
                        aria-label={`${open ? "Hide" : "Show"} details of order ${order.id}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          setOpenId(open ? null : order.id)
                        }}
                        className="inline-flex size-10 items-center justify-center rounded-lg text-brand-midnight transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal"
                      >
                        <ChevronDownIcon
                          aria-hidden="true"
                          className={cn(
                            "size-5 transition-transform",
                            open && "rotate-180"
                          )}
                        />
                      </button>
                    </td>
                  </tr>
                  {open && (
                    <tr
                      id={`details-${order.id.slice(1)}`}
                      className="bg-brand-tint/30"
                    >
                      <td colSpan={COLUMNS} className="p-0">
                        <div className="sticky left-0 w-[100cqw] p-3 sm:p-4">
                          <PurchaseDetails order={order} />
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              )
            })}
          </tbody>
        </table>
      </div>

      <TablePagination
        pagination={{
          page: 1,
          limit: buyerOrders.length,
          total: buyerSummary.orders,
          totalPages: Math.ceil(buyerSummary.orders / buyerOrders.length),
        }}
        label="orders"
      />
    </section>
  )
}
