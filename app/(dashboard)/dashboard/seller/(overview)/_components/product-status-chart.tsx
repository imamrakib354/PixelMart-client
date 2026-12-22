import Link from "next/link"
import { ArrowUpRightIcon, TriangleAlertIcon } from "lucide-react"

import { DonutChart } from "../../../_components/overview/donut-chart"
import {
  headingClass,
  mutedClass,
  panelClass,
  textLinkClass,
} from "../../../_components/overview/overview-styles"
import { statusLabels } from "../../../_lib/product-status"
import type { SellerDashboard } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

const statuses = [
  { status: "approved", color: "var(--series-1)" },
  { status: "pending", color: "var(--series-4)" },
  { status: "rejected", color: "var(--series-8)" },
  { status: "archived", color: "#8aa0ac" },
] as const

/** The seller's products by status. Each status opens its tab in My Products. */
export function ProductStatusChart({
  products,
}: Pick<SellerDashboard, "products">) {
  return (
    <section
      aria-labelledby="status-heading"
      className={cn(panelClass, "flex h-full flex-col p-5 sm:p-6")}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="status-heading" className={headingClass}>
          My products
        </h2>
        <Link href="/dashboard/seller/products" className={textLinkClass}>
          View all
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <DonutChart
        half
        totalLabel={products.total === 1 ? "product" : "products"}
        className="my-auto space-y-6 py-6"
        slices={statuses.map(({ status, color }) => ({
          label: statusLabels[status],
          value: products[status],
          color,
          href: `/dashboard/seller/products?status=${status}`,
        }))}
      />

      <div>
        {products.rejected > 0 ? (
          <Link
            href="/dashboard/seller/products?status=rejected"
            className="flex items-start gap-3 rounded-xl bg-red-50 p-4 text-[15px] text-red-800 transition-colors outline-none hover:bg-red-100 focus-visible:ring-2 focus-visible:ring-red-500 dark:bg-red-400/10 dark:text-red-200 dark:hover:bg-red-400/20"
          >
            <TriangleAlertIcon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0"
            />
            <span>
              <strong>
                {products.rejected}{" "}
                {products.rejected === 1 ? "product was" : "products were"}{" "}
                rejected.
              </strong>{" "}
              Read the admin&apos;s reason.
            </span>
          </Link>
        ) : (
          <p
            className={cn(
              "rounded-xl bg-brand-porcelain p-4 text-[15px] dark:bg-white/5",
              mutedClass
            )}
          >
            {products.total === 0
              ? "You have no products yet. Add your first one to start selling."
              : "No rejected products. Nothing needs your attention."}
          </p>
        )}
      </div>
    </section>
  )
}
