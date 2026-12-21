import type { Metadata } from "next"
import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { NeedsAttention } from "./_components/needs-attention"
import { ProductFilters } from "./_components/product-filters"
import { ProductTable } from "./_components/product-table"
import { ProductTabs } from "./_components/product-tabs"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"

export const metadata: Metadata = { title: "My Products" }

/** My Products (design with demo data): status tabs, filters and the seller's product table. */
export default function SellerProductsPage() {
  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="My Products"
        description="Manage what you sell. Every change to a live product is reviewed first."
      >
        <Link
          href="/dashboard/seller/products/add"
          className="inline-flex h-12 items-center gap-2 rounded-xl bg-brand-teal px-5 text-base font-bold text-white shadow-[0_10px_22px_-12px_rgb(0_124_121/0.8)] transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          <PlusIcon aria-hidden="true" className="size-5" />
          Add product
        </Link>
      </DashboardPageHeader>

      <NeedsAttention />
      <ProductTabs />
      <ProductFilters />
      <ProductTable />
    </div>
  )
}
