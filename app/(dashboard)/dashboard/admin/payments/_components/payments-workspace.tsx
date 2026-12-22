"use client"

import { useEffect, useState } from "react"
import { ChevronRightIcon } from "lucide-react"
import { AnimatePresence, m } from "motion/react"

import { PaymentTabs } from "./payment-tabs"
import { ValidationDetails } from "./validation-details"
import {
  cardClass,
  tdClass,
  thClass,
} from "../../../_components/dashboard-styles"
import { PaymentStatusPill } from "../../../_components/payment-status-pill"
import { TablePagination } from "../../../_components/table-pagination"
import { gatewayLabels, shortOrderId } from "../../../_lib/order-status"
import { useDetails } from "../../../_lib/use-details"
import { getAdminPayment } from "@/lib/actions/orders"
import { formatBdt, formatDate, formatTime } from "@/lib/format"
import { duration, ease } from "@/lib/motion"
import type {
  AdminPayment,
  AdminPaymentsResult,
  ListQuery,
  Pagination,
} from "@/lib/types/orderTypes"
import { cn } from "@/lib/utils"

/** The card and the table move together (the grid uses the same timing in CSS). */
const slide = { duration: duration.enter, ease }

/** Status tabs and the payments table, with the chosen payment's details in a card beside it. */
export function PaymentsWorkspace({
  payments,
  counts,
  pagination,
  params,
}: {
  payments: AdminPayment[]
  counts: AdminPaymentsResult["counts"]
  pagination: Pagination
  params: ListQuery
}) {
  const details = useDetails(getAdminPayment)
  const { opened, setOpened } = details
  // The card closes by itself when a filter takes its payment off the list.
  const selected = payments.find((payment) => payment.id === opened?.id) ?? null
  // True while the card is on screen, including while it is closing.
  const [compact, setCompact] = useState(false)

  // Gateway and Validated are hidden while the table is narrow (the card shows both).
  const wideColumn = cn(
    "hidden @4xl:table-cell",
    compact ? "xl:max-[112rem]:hidden!" : "animate-in duration-300 fade-in"
  )

  function toggle(id: string) {
    setCompact(true)
    details.toggle(id)
  }

  // Escape closes the details card, wherever the focus is.
  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpened(null)
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [setOpened])

  return (
    <>
      <PaymentTabs params={params} counts={counts} />

      <div
        className={cn(
          "grid grid-cols-[minmax(0,1fr)] transition-[grid-template-columns,column-gap] duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          selected
            ? "xl:grid-cols-[minmax(0,1fr)_360px] xl:gap-x-4 2xl:grid-cols-[minmax(0,1fr)_400px]"
            : "xl:grid-cols-[minmax(0,1fr)_0px]"
        )}
      >
        <section
          aria-label="Payments"
          className={cn(cardClass, "flex flex-col self-start overflow-hidden")}
        >
          <div className="@container overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse">
              <thead className="border-b border-brand-border bg-brand-porcelain/60">
                <tr>
                  <th scope="col" className={thClass}>
                    Transaction
                  </th>
                  <th scope="col" className={thClass}>
                    Buyer
                  </th>
                  <th scope="col" className={cn(thClass, wideColumn)}>
                    Gateway
                  </th>
                  <th scope="col" className={cn(thClass, "text-right")}>
                    Amount
                  </th>
                  <th scope="col" className={thClass}>
                    Status
                  </th>
                  <th scope="col" className={cn(thClass, wideColumn)}>
                    Validated
                  </th>
                  <th scope="col" className={cn(thClass, "text-right")}>
                    Details
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-border">
                {payments.length === 0 && (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-4 py-12 text-center text-brand-steel"
                    >
                      {counts.all > 0
                        ? "No payments match these filters."
                        : "No payments yet."}
                    </td>
                  </tr>
                )}
                {payments.map((payment) => {
                  const active = payment.id === selected?.id
                  return (
                    <tr
                      key={payment.id}
                      onClick={() => toggle(payment.id)}
                      className={cn(
                        "cursor-pointer transition-colors",
                        active
                          ? "bg-brand-tint/60"
                          : "hover:bg-brand-porcelain/60"
                      )}
                    >
                      <td className={cn(tdClass, "whitespace-nowrap")}>
                        <p className="font-bold tabular-nums">
                          {payment.transactionId}
                        </p>
                        <p
                          title={payment.orderId}
                          className="text-sm text-brand-steel"
                        >
                          {shortOrderId(payment.orderId)}
                        </p>
                      </td>
                      <td className={tdClass}>
                        <p className="font-bold whitespace-nowrap">
                          {payment.buyer.name}
                        </p>
                        <p className="text-sm break-all text-brand-steel">
                          {payment.buyer.email}
                        </p>
                      </td>
                      <td
                        className={cn(tdClass, "whitespace-nowrap", wideColumn)}
                      >
                        {gatewayLabels[payment.gateway]}
                      </td>
                      <td
                        className={cn(
                          tdClass,
                          "text-right font-bold whitespace-nowrap tabular-nums"
                        )}
                      >
                        {formatBdt(payment.amountPaisa)}
                      </td>
                      <td className={tdClass}>
                        <PaymentStatusPill status={payment.status} />
                      </td>
                      <td
                        className={cn(
                          tdClass,
                          "whitespace-nowrap text-brand-steel",
                          wideColumn
                        )}
                      >
                        {payment.verifiedAt ? (
                          <>
                            <p className="text-brand-midnight">
                              {formatDate(payment.verifiedAt)}
                            </p>
                            <p className="text-sm">
                              {formatTime(payment.verifiedAt)}
                            </p>
                          </>
                        ) : (
                          "Not validated"
                        )}
                      </td>
                      <td className={cn(tdClass, "text-right")}>
                        <button
                          type="button"
                          aria-expanded={active}
                          aria-label={`${active ? "Hide" : "Show"} details of payment ${payment.transactionId}`}
                          onClick={(event) => {
                            event.stopPropagation()
                            toggle(payment.id)
                          }}
                          className={cn(
                            "inline-flex size-9 items-center justify-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                            active
                              ? "bg-brand-teal text-white"
                              : "text-brand-steel hover:bg-white hover:text-brand-midnight"
                          )}
                        >
                          <ChevronRightIcon
                            aria-hidden="true"
                            className="size-5"
                          />
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          <TablePagination pagination={pagination} label="payments" />
        </section>

        {/* A column beside the table on wide screens, a drawer from the right on smaller ones. */}
        <div className="min-w-0 xl:overflow-x-clip">
          <AnimatePresence onExitComplete={() => setCompact(false)}>
            {selected && (
              <m.aside
                key="card"
                aria-label="Payment details"
                initial={{ opacity: 0, x: 48 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 48 }}
                transition={slide}
                className="fixed inset-y-0 right-0 z-40 w-full max-w-[420px] overflow-y-auto border-l border-brand-border bg-white shadow-2xl xl:sticky xl:inset-auto xl:top-[104px] xl:z-auto xl:max-h-[calc(100dvh-120px)] xl:w-[360px] xl:max-w-none xl:rounded-2xl xl:border xl:shadow-[0_8px_24px_-16px_rgb(16_37_53/0.25)] 2xl:w-[400px]"
              >
                {/* Fades in again when another payment is chosen. */}
                <m.div
                  key={selected.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={slide}
                >
                  <ValidationDetails
                    payment={selected}
                    result={opened?.result}
                    onClose={() => setOpened(null)}
                  />
                </m.div>
              </m.aside>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}
