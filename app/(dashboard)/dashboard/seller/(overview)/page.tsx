import type { Metadata } from "next"
import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { BestSellers } from "./_components/best-sellers"
import { PerformancePanel } from "./_components/performance-panel"
import { ProductStatusChart } from "./_components/product-status-chart"
import { QuickLinks } from "./_components/quick-links"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { RangeTabs } from "../../_components/overview/range-tabs"
import { readParams, type PageSearchParams } from "../../_lib/list-params"
import { Reveal } from "@/components/shared/reveal"
import { getSellerDashboard } from "@/lib/actions/dashboard"

export const metadata: Metadata = { title: "Overview" }

/**
 * The seller's own store. ?months=3, 6 or 12 sets the chart's period and ?productId= shows one
 * product instead of the whole store.
 */
export default async function SellerOverviewPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const { months, productId } = await readParams(searchParams)
  const data = await getSellerDashboard({ months, productId })

  if (data.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageHeader
          title="Store performance"
          description="What you sell, what you earn and what buyers think."
        />
        <LoadError message={data.error} />
        {productId && (
          <Link
            href="/dashboard/seller"
            className="font-bold text-accent-foreground underline underline-offset-4"
          >
            Back to the whole store
          </Link>
        )}
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Store performance"
        description="What you sell, what you earn and what buyers think."
      >
        <div className="flex flex-wrap items-center gap-3">
          <RangeTabs value={data.monthCount} />
          <Link
            href="/dashboard/seller/products/add"
            className="inline-flex h-12 items-center gap-2 rounded-xl bg-primary px-5 text-base font-bold text-primary-foreground shadow-[0_10px_22px_-12px_rgb(0_124_121/0.8)] transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <PlusIcon aria-hidden="true" className="size-5" />
            Add product
          </Link>
        </div>
      </DashboardPageHeader>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Reveal className="min-w-0">
          <PerformancePanel data={data} />
        </Reveal>
        <Reveal index={1} columns={2} className="min-w-0">
          <ProductStatusChart products={data.products} />
        </Reveal>
      </div>

      <BestSellers
        products={data.bestSellers}
        selectedId={data.selected?.id ?? null}
        months={months}
      />
      <QuickLinks />
    </div>
  )
}
