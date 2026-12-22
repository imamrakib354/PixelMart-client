"use client"

import { Fragment } from "react"
import { ChevronDownIcon } from "lucide-react"

import { OrderDetails } from "./order-details"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { OrderProducts } from "../../../_components/order-products"
import { OrderStatusPill } from "../../../_components/order-status-pill"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { TablePagination } from "../../../_components/table-pagination"
import { shortOrderId } from "../../../_lib/order-status"
import { useDetails } from "../../../_lib/use-details"
import { SellerAvatar } from "@/components/product/seller-avatar"
import { Skeleton } from "@/components/ui/skeleton"
import { getAdminOrder } from "@/lib/actions/orders"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import type { AdminOrder, Pagination } from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

const COLUMNS = 7

/** All orders. One order can be opened at a time to show its products, activity and payment. */
export function OrdersTable({
  orders,
  pagination,
  hasOrders,
}: {
  orders: AdminOrder[]
  pagination: Pagination
  /** False when there is no order at all (not only filtered out). */
  hasOrders: boolean
}) {
  const { opened, toggle } = useDetails(getAdminOrder)

  return (
    <section
      aria-label="All orders"
      className={cn(cardClass, "flex flex-col overflow-hidden")}
    >
      <div className="@container overflow-x-auto">
        <table className="w-full min-w-[1000px] border-collapse">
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
                Payment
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
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={COLUMNS}
                  className="px-4 py-12 text-center text-brand-steel"
                >
                  {hasOrders
                    ? "No orders match these filters."
                    : "No orders yet."}
                </td>
              </tr>
            )}
            {orders.map((order) => {
              const open = order.id === opened?.id
              const number = shortOrderId(order.id)
              return (
                <Fragment key={order.id}>
                  <tr
                    onClick={() => toggle(order.id)}
                    className={cn(
                      "cursor-pointer transition-colors",
                      open ? "bg-brand-tint/60" : "hover:bg-brand-porcelain/60"
                    )}
                  >
                    <td className={cn(tdClass, "whitespace-nowrap")}>
                      <p title={order.id} className="font-bold">
                        {number}
                      </p>
                      <p className="text-sm text-brand-steel">
                        {formatDate(order.createdAt)},{" "}
                        {formatTime(order.createdAt)}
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
                        products={order.items.map((line) => ({
                          id: line.productId,
                          name: line.name,
                          image: line.thumbnailUrl,
                        }))}
                      />
                    </td>
                    <td
                      className={cn(
                        tdClass,
                        "text-right font-bold whitespace-nowrap tabular-nums"
                      )}
                    >
                      {formatBdt(order.totalPaisa)}
                    </td>
                    <td className={tdClass}>
                      <PaymentStatusPill status={order.paymentStatus} />
                    </td>
                    <td className={tdClass}>
                      <OrderStatusPill status={order.orderStatus} />
                    </td>
                    <td className={cn(tdClass, "text-right")}>
                      <button
                        type="button"
                        aria-expanded={open}
                        aria-controls={`details-${order.id}`}
                        aria-label={`${open ? "Hide" : "Show"} details of order ${number}`}
                        onClick={(event) => {
                          event.stopPropagation()
                          toggle(order.id)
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
                    <tr id={`details-${order.id}`} className="bg-brand-tint/30">
                      <td colSpan={COLUMNS} className="p-0">
                        <div className="sticky left-0 w-[100cqw] p-3 sm:p-4">
                          {!opened.result ? (
                            <Skeleton
                              aria-label="Loading the order"
                              className="h-40 w-full rounded-2xl"
                            />
                          ) : opened.result.error !== undefined ? (
                            <p role="alert" className="text-red-600">
                              {opened.result.error}
                            </p>
                          ) : (
                            <OrderDetails order={opened.result.order} />
                          )}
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

      <TablePagination pagination={pagination} label="orders" />
    </section>
  )
}
