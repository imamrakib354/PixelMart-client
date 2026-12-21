import type { Metadata } from "next"

import { AdminPageTitle } from "../_components/admin-page-title"
import { ProductFilters } from "./_components/product-filters"
import { ProductWorkspace } from "./_components/product-workspace"
import { ProductTabs } from "./_components/product-tabs"

export const metadata: Metadata = { title: "Product Management" }

/** Admin Product Management page: design only (sample rows, no data or actions yet). */
export default function AdminProductsPage() {
  return (
    <div className="space-y-5">
      <AdminPageTitle>Product Management</AdminPageTitle>
      <ProductTabs />
      <ProductFilters />
      <ProductWorkspace />
    </div>
  )
}
