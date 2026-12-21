"use client"

import { useState } from "react"
import { ChevronRightIcon } from "lucide-react"

import { PaymentTabs, type PaymentTab } from "./payment-tabs"
import { ValidationDetails } from "./validation-details"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { TablePagination } from "../../../_components/table-pagination"
import {
  demoOrders,
  orderTotal,
  paymentCounts,
  type DemoOrder,
} from "../../../_lib/demo-orders"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { cn } from "@/lib/utils"

const counts: Record<PaymentTab, number> = {
  all: paymentCounts.all,
  paid: paymentCounts.paid,
  pending: paymentCounts.pending,
  failed: paymentCounts.failed,
  review: paymentCounts.needsReview,
}

function matchesTab(order: DemoOrder, tab: PaymentTab) {
  if (tab === "all") return true
  if (tab === "review") return Boolean(order.payment.needsReview)
  return order.payment.status === tab
}

/** Status tabs, the payments table and the validation details of the chosen payment. */
export function PaymentsWorkspace() {
  const [tab, setTab] = useState<PaymentTab>("all")
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const rows = demoOrders.filter((order) => matchesTab(order, tab))
  const selected = demoOrders.find((order) => order.id === selectedId) ?? null

  return (
    <>
      <PaymentTabs active={tab} counts={counts} onChange={setTab} />

      <section
        aria-label="Payments"
        className={cn(cardClass, "flex flex-col overflow-hidden")}
      >
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse">
            <thead className="border-b border-brand-border bg-brand-porcelain/60">
              <tr>
                <th scope="col" className={thClass}>
                  Transaction
                </th>
                <th scope="col" className={thClass}>
                  Buyer
                </th>
                <th scope="col" className={thClass}>
                  Gateway
                </th>
                <th scope="col" className={cn(thClass, "text-right")}>
                  Amount
                </th>
                <th scope="col" className={thClass}>
                  Status
                </th>
                <th scope="col" className={thClass}>
                  Validated
                </th>
                <th scope="col" className={cn(thClass, "text-right")}>
                  Details
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {rows.map((order) => {
                const { payment } = order
                const active = order.id === selectedId
                return (
                  <tr
                    key={order.id}
                    onClick={() => setSelectedId(order.id)}
                    className={cn(
                      "cursor-pointer transition-colors",
                      active
                        ? "bg-brand-tint/60"
                        : "hover:bg-brand-porcelain/60"
                    )}
                  >
                    <td className={cn(tdClass, "whitespace-nowrap")}>
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation()
                          setSelectedId(order.id)
                        }}
                        className="block text-left font-bold tabular-nums outline-none hover:underline focus-visible:underline"
                      >
                        {payment.transactionId}
                      </button>
                      <p className="text-sm text-brand-steel">{order.id}</p>
                    </td>
                    <td className={tdClass}>
                      <p className="font-bold whitespace-nowrap">
                        {order.buyer.name}
                      </p>
                      <p className="text-sm break-all text-brand-steel">
                        {order.buyer.email}
                      </p>
                    </td>
                    <td className={cn(tdClass, "whitespace-nowrap")}>
                      {payment.gateway}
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
                      <div className="flex flex-wrap items-center gap-1.5">
                        <PaymentStatusPill status={payment.status} />
                        {payment.needsReview && (
                          <span className="rounded-full bg-violet-50 px-2.5 py-1 text-sm font-semibold text-violet-700">
                            Review
                          </span>
                        )}
                      </div>
                    </td>
                    <td
                      className={cn(
                        tdClass,
                        "whitespace-nowrap text-brand-steel"
                      )}
                    >
                      {payment.validatedAt ? (
                        <>
                          <p className="text-brand-midnight">
                            {formatDate(payment.validatedAt)}
                          </p>
                          <p className="text-sm">
                            {formatTime(payment.validatedAt)}
                          </p>
                        </>
                      ) : (
                        "Not validated"
                      )}
                    </td>
                    <td className={cn(tdClass, "text-right")}>
                      <ChevronRightIcon
                        aria-hidden="true"
                        className="ml-auto size-5 text-brand-steel"
                      />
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
            total: tab === "all" ? paymentCounts.all : counts[tab],
            totalPages:
              tab === "all" ? Math.ceil(paymentCounts.all / rows.length) : 1,
          }}
          label="payments"
        />
      </section>

      <Sheet
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedId(null)
        }}
      >
        <SheetContent
          side="right"
          className="gap-0 bg-white text-brand-midnight data-[side=right]:w-full data-[side=right]:sm:max-w-[460px]"
        >
          <SheetHeader className="p-5 pr-14">
            <SheetTitle className="font-display text-2xl font-extrabold text-brand-midnight">
              Validation details
            </SheetTitle>
            <SheetDescription className="text-[15px] text-brand-steel">
              What the payment gateway answered, for support and auditing.
            </SheetDescription>
          </SheetHeader>
          {selected && <ValidationDetails order={selected} />}
        </SheetContent>
      </Sheet>
    </>
  )
}
