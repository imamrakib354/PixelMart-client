"use client"

import { useState } from "react"

import { ProductReviewCard } from "./product-review-card"
import { ProductTable } from "./product-table"
import type { AdminProduct, Pagination } from "@/lib/types/adminTypes"

/** Products table and review card. Only the selected product's id is kept in state. */
export function ProductWorkspace({
  products,
  pagination,
}: {
  products: AdminProduct[]
  pagination: Pagination
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  // Falls back to the first row when nothing is selected or the selected product left this page.
  const selected =
    products.find((product) => product.id === selectedId) ?? products[0] ?? null

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[1fr_440px]">
      <ProductTable
        products={products}
        pagination={pagination}
        selectedId={selected?.id ?? null}
        onSelect={setSelectedId}
      />
      <ProductReviewCard key={selected?.id} product={selected} />
    </div>
  )
}
