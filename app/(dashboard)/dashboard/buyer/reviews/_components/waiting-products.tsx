import { SparklesIcon } from "lucide-react"

import { ProductThumb } from "../../../_components/product-thumb"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import { cn } from "@/lib/utils"

/** Purchased products that have no review yet. Choosing one fills the product field of the form. */
export function WaitingProducts({
  productIds,
  selectedId,
  onSelect,
}: {
  productIds: string[]
  selectedId: string | null
  onSelect: (productId: string) => void
}) {
  if (productIds.length === 0) return null

  return (
    <section
      aria-label="Products waiting for your review"
      className="flex flex-wrap items-center gap-x-5 gap-y-3 rounded-2xl border border-brand-turquoise/60 bg-gradient-to-r from-brand-tint to-white px-5 py-4"
    >
      <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-teal shadow-sm ring-1 ring-brand-border">
        <SparklesIcon aria-hidden="true" className="size-6" />
      </span>
      <div className="min-w-0 flex-1 basis-56">
        <p className="font-display text-lg font-extrabold text-brand-midnight">
          {productIds.length === 1
            ? "1 product is waiting for your review"
            : `${productIds.length} products are waiting for your review`}
        </p>
        <p className="text-[15px] text-brand-steel">
          Your honest feedback helps other buyers and the seller.
        </p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {productIds.map((id) => {
          const product = findDemoProduct(id)
          const active = id === selectedId
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={active}
                onClick={() => onSelect(id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-xl border bg-white py-1.5 pr-4 pl-1.5 text-[15px] font-semibold text-brand-midnight transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                  active
                    ? "border-brand-teal bg-brand-tint"
                    : "border-brand-border hover:bg-brand-porcelain"
                )}
              >
                <ProductThumb
                  src={product.image}
                  className="h-9 w-12 rounded-lg"
                />
                {product.name}
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
