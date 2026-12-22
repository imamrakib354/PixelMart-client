"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRightIcon, ChevronRightIcon, CircleCheckIcon } from "lucide-react"
import { m } from "motion/react"

import {
  headingClass,
  mutedClass,
  panelClass,
  strongClass,
} from "../../../_components/overview/overview-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { formatDate } from "@/lib/format"
import { duration, ease, stagger } from "@/lib/motion"
import type { AdminDashboard } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** What waits for an admin: products and seller applications, the oldest first. */
export function ReviewQueue({
  pending,
  queue,
}: {
  pending: AdminDashboard["stats"]["pending"]
  queue: AdminDashboard["queue"]
}) {
  const [tab, setTab] = useState<"products" | "applications">("products")

  const tabs = [
    { id: "products", label: "Products", count: pending.products },
    { id: "applications", label: "Sellers", count: pending.applications },
  ] as const

  const rows =
    tab === "products"
      ? queue.products.map((product) => ({
          id: product.id,
          title: product.name,
          detail: `${product.sellerName} · ${product.categoryName}`,
          since: product.createdAt,
          image: product.thumbnailUrl,
          href: `/dashboard/admin/products/${product.id}`,
        }))
      : queue.applications.map((application) => ({
          id: application.id,
          title: application.storeName,
          detail: application.applicantName,
          since: application.createdAt,
          image: null,
          href: "/dashboard/admin/sellers?status=pending",
        }))

  return (
    <section
      aria-labelledby="queue-heading"
      className={cn(panelClass, "flex h-full flex-col p-5 sm:p-6")}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="queue-heading" className={headingClass}>
          Pending approvals
        </h2>
        <span className="rounded-full bg-amber-100 px-3 py-0.5 text-lg font-extrabold text-amber-800 tabular-nums dark:bg-amber-400/20 dark:text-amber-200">
          {pending.products + pending.applications}
        </span>
      </div>

      <div
        role="group"
        aria-label="Kind of approval"
        className="mt-4 grid grid-cols-2 gap-1 rounded-xl bg-brand-porcelain p-1 dark:bg-white/5"
      >
        {tabs.map(({ id, label, count }) => (
          <button
            key={id}
            type="button"
            aria-pressed={tab === id}
            onClick={() => setTab(id)}
            className={cn(
              "flex h-10 items-center justify-center gap-2 rounded-lg text-[15px] font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
              tab === id
                ? "bg-white text-brand-teal-hover shadow-sm dark:bg-white/15 dark:text-white"
                : "text-brand-steel hover:text-brand-midnight dark:text-brand-on-dark-muted dark:hover:text-white"
            )}
          >
            {label}
            <span className="tabular-nums">{count}</span>
          </button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 py-10 text-center">
          <CircleCheckIcon
            aria-hidden="true"
            className="size-10 text-brand-teal dark:text-brand-turquoise"
          />
          <p className={mutedClass}>Nothing is waiting here.</p>
        </div>
      ) : (
        <ul key={tab} className="mt-3 flex-1">
          {rows.map((row, index) => (
            <m.li
              key={row.id}
              initial={{ opacity: 0, x: 12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: duration.enter,
                ease,
                delay: index * stagger.grid,
              }}
            >
              <Link
                href={row.href}
                className="group flex items-center gap-3 rounded-xl px-2 py-2.5 transition-colors outline-none hover:bg-brand-tint/60 focus-visible:ring-2 focus-visible:ring-brand-teal dark:hover:bg-white/5"
              >
                {row.image === null ? (
                  <span
                    aria-hidden="true"
                    className="flex h-12 w-16 shrink-0 items-center justify-center rounded-lg bg-violet-50 font-display text-xl font-extrabold text-violet-600 dark:bg-violet-400/15 dark:text-violet-300"
                  >
                    {row.title.charAt(0).toUpperCase()}
                  </span>
                ) : (
                  <ProductThumb src={row.image} className="h-12 w-16" />
                )}
                <span className="min-w-0 flex-1">
                  <span className={cn("block truncate font-bold", strongClass)}>
                    {row.title}
                  </span>
                  <span className={cn("block truncate text-sm", mutedClass)}>
                    {row.detail}
                  </span>
                  <span className={cn("block text-sm", mutedClass)}>
                    Since {formatDate(row.since)}
                  </span>
                </span>
                <ChevronRightIcon
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 transition-transform group-hover:translate-x-0.5",
                    mutedClass
                  )}
                />
              </Link>
            </m.li>
          ))}
        </ul>
      )}

      <Link
        href={
          tab === "products"
            ? "/dashboard/admin/products?status=pending"
            : "/dashboard/admin/sellers?status=pending"
        }
        className="mt-3 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-teal px-5 font-bold text-white transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
      >
        {tab === "products" ? "Review products" : "Review applications"}
        <ArrowRightIcon aria-hidden="true" className="size-5" />
      </Link>
    </section>
  )
}
