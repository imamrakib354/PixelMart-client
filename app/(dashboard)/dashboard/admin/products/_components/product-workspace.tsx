"use client"

import { useState } from "react"

import { sampleProducts } from "../_lib/sample-products"
import { ProductReviewCard } from "./product-review-card"
import { ProductTable } from "./product-table"

/** Table and review card side by side. The selected row decides which product the card shows. */
export function ProductWorkspace() {
  const [selectedId, setSelectedId] = useState(sampleProducts[0].id)
  const selected =
    sampleProducts.find((product) => product.id === selectedId) ??
    sampleProducts[0]

  return (
    <div className="grid items-stretch gap-5 xl:grid-cols-[1fr_440px]">
      <ProductTable
        products={sampleProducts}
        selectedId={selected.id}
        onSelect={setSelectedId}
      />
      <ProductReviewCard product={selected} />
    </div>
  )
}
