"use client"

import { Fragment, useState } from "react"
import { ChevronDownIcon } from "lucide-react"

import { OrderDetails } from "./order-details"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { OrderProducts } from "../../../_components/order-products"
import { OrderStatusPill } from "../../../_components/order-status-pill"
import { TablePagination } from "../../../_components/table-pagination"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import { demoOrders, orderCounts, orderTotal } from "../../../_lib/demo-orders"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

const COLUMNS = 6

/** All orders. One order can be opened at a time to show its products, activity and payment. */
export function OrdersTable() {
  const [openId, setOpenId] = useState<string | null>(demoOrders[1].id)

  return (
    <section
      aria-label="All orders"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <div className="@container overflow-x-auto">
        <table className="w-full min-w-[900px] border-collapse">
          <thead className="border-b border-brand-border bg-brand-porcelain/60">
            <tr>
              <th scope="col" className={thClass}>
                Order
              </th>
              <th scope="col" className={thClass}>
                Buyer
              </th>
              <th scope="col" className={thClass}>
                Products
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Total
              </th>
              <th scope="col" className={thClass}>
                Status
              </th>
              <th scope="col" className={cn(thClass, "text-right")}>
                Details
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-brand-border">
            {demoOrders.map((order) => {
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
                    <td className={cn(tdClass, "whitespace-nowrap")}>
                      <p className="font-bold">{order.id}</p>
                      <p className="text-sm text-brand-steel">
                        {formatDate(order.placedAt)},{" "}
                        {formatTime(order.placedAt)}
                      </p>
                    </td>
                    <td className={tdClass}>
                      <div className="flex items-center gap-3">
                        <SellerAvatar name={order.buyer.name} size={40} />
                        <div className="min-w-0">
                          <p className="font-bold whitespace-nowrap">
                            {order.buyer.name}
                          </p>
                          <p className="text-sm break-all text-brand-steel">
                            {order.buyer.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className={cn(tdClass, "min-w-[240px]")}>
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
                          <OrderDetails order={order} />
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
          limit: demoOrders.length,
          total: orderCounts.all,
          totalPages: Math.ceil(orderCounts.all / demoOrders.length),
        }}
        label="orders"
      />
    </section>
  )
}
