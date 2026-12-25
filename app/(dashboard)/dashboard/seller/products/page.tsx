import type { Metadata } from "next"
import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { NeedsAttention } from "./_components/needs-attention"
import { ProductFilters } from "./_components/product-filters"
import { ProductTable } from "./_components/product-table"
import { ProductTabs } from "./_components/product-tabs"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import {
  readParams,
  redirectPastEnd,
  type PageSearchParams,
} from "../../_lib/list-params"
import { getCategories, getMyProducts } from "@/lib/actions/product"

export const metadata: Metadata = { title: "My Products" }

/**
 * The seller's own products. The URL decides what is loaded, for example
 * ?search=kit&category=ui-kits&status=approved&sort=sales&page=2
 */
export default async function SellerProductsPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const params = await readParams(searchParams)
  const [result, categories] = await Promise.all([
    getMyProducts({
      search: params.search,
      category: params.category,
      status: params.status,
      sort: params.sort,
      page: params.page,
    }),
    getCategories(),
  ])
  if (result.error === undefined) {
    redirectPastEnd("/dashboard/seller/products", params, result.pagination)
  }

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="My Products"
        description="Manage what you sell. Every change to a live product is reviewed first."
      >
        <Link
          href="/dashboard/seller/products/add"
          className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <PlusIcon aria-hidden="true" className="size-5" />
          Add product
        </Link>
      </DashboardPageHeader>

      {result.error !== undefined ? (
        <LoadError message={result.error} />
      ) : (
        <>
          <NeedsAttention
            products={result.rejected}
            categories={categories}
            total={result.counts.rejected}
          />
          <ProductTabs params={params} counts={result.counts} />
          <ProductFilters params={params} categories={categories} />
          <ProductTable
            products={result.products}
            categories={categories}
            pagination={result.pagination}
            hasProducts={result.counts.all > 0}
          />
        </>
      )}
    </div>
  )
}
