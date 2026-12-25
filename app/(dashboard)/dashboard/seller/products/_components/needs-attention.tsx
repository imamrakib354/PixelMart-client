import { TriangleAlertIcon } from "lucide-react"

import { RejectionReasonButton } from "./rejection-reason-button"
import type { Category, SellerProduct } from "@/lib/types/productTypes"

/** Banner that points the seller to rejected products and their feedback. */
export function NeedsAttention({
  products,
  categories,
  total,
}: {
  products: SellerProduct[]
  categories: Category[]
  /** All rejected products, not only the ones given. */
  total: number
}) {
  if (total === 0) return null

  return (
    <section
      aria-label="Products that need attention"
      className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-destructive-border bg-gradient-to-r from-destructive-surface to-card px-5 py-4"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-card text-destructive shadow-sm ring-1 ring-destructive-border">
        <TriangleAlertIcon aria-hidden="true" className="size-6" />
      </span>
      <div className="min-w-0 flex-1 basis-64">
        <p className="font-display text-lg font-extrabold text-foreground">
          {total === 1
            ? "1 product was rejected"
            : `${total} products were rejected`}
        </p>
        <p className="text-[15px] text-muted-foreground">
          Read the admin&apos;s feedback, fix the issue and resubmit.
        </p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {products.map((product) => (
          <li key={product.id}>
            <RejectionReasonButton
              product={product}
              categories={categories}
              className="inline-flex h-10 items-center rounded-xl border border-destructive-border bg-card px-4 text-[15px] no-underline hover:bg-destructive-surface"
            >
              Feedback: {product.name}
            </RejectionReasonButton>
          </li>
        ))}
      </ul>
    </section>
  )
}
