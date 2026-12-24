import type { Metadata } from "next"
import { redirect } from "next/navigation"

import { DashboardPageTitle } from "../../_components/dashboard-page-title"
import { cardClass } from "../../_components/dashboard-styles"
import { ProductFilters } from "./_components/product-filters"
import { ProductTabs } from "./_components/product-tabs"
import { ProductWorkspace } from "./_components/product-workspace"
import { getAdminProducts } from "@/lib/actions/admin"
import { getCategories } from "@/lib/actions/product"

export const metadata: Metadata = { title: "Product Management" }

type SearchParams = Record<string, string | string[] | undefined>

/**
 * Admin Product Management. The URL decides what is loaded, for example
 * ?status=pending&category=ui-kits&sort=oldest&page=2
 */
export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const value = (name: string) =>
    typeof params[name] === "string" ? params[name] : undefined

  const query = {
    search: value("search"),
    category: value("category"),
    status: value("status"),
    dateFrom: value("dateFrom"),
    dateTo: value("dateTo"),
    sort: value("sort"),
    page: value("page"),
  }
  const [result, categories] = await Promise.all([
    getAdminProducts(query),
    getCategories(),
  ])

  if (result.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageTitle>Product Management</DashboardPageTitle>
        <ProductFilters categories={categories} />
        <p className={`${cardClass} p-6 text-destructive`}>{result.error}</p>
      </div>
    )
  }

  // A page past the end (for example after the last product on it was moved) goes to the last page.
  const { page, totalPages } = result.pagination
  if (totalPages > 0 && page > totalPages) {
    const url = new URLSearchParams()
    for (const [name, val] of Object.entries(query)) if (val) url.set(name, val)
    url.set("page", String(totalPages))
    redirect(`/dashboard/admin/products?${url.toString()}`)
  }

  return (
    <div className="space-y-5">
      <DashboardPageTitle>Product Management</DashboardPageTitle>
      <ProductTabs stats={result.stats} />
      <ProductFilters categories={categories} />
      <ProductWorkspace
        products={result.products}
        pagination={result.pagination}
      />
    </div>
  )
}
