import type { Metadata } from "next"

import { ProductForm } from "../_components/product-form/product-form"
import { getCategories } from "@/lib/actions/product"

export const metadata: Metadata = { title: "Add Product" }

/** Add Product page: loads the active categories and renders the form. */
export default async function AddProductPage() {
  const categories = await getCategories()

  return (
    <div className="space-y-5">
      <div>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Add digital product
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Submit your product for admin review.
        </p>
      </div>

      <ProductForm categories={categories} />
    </div>
  )
}
