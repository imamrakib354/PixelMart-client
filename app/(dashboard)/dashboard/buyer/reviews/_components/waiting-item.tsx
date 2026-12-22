import Link from "next/link"
import { PencilLineIcon } from "lucide-react"

import { ProductThumb } from "../../../_components/product-thumb"
import { formatDate } from "@/lib/format"
import type { EligibleProduct } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/** A paid product without a review, with "Write a review". */
export function WaitingItem({
  product,
  open,
  onWrite,
}: {
  product: EligibleProduct
  /** Its form is open beside the list. */
  open: boolean
  onWrite: () => void
}) {
  return (
    <article
      className={cn(
        "flex gap-4 border-l-4 px-4 py-5 sm:px-5",
        open ? "border-brand-teal bg-brand-tint/50" : "border-transparent"
      )}
    >
      <ProductThumb
        src={product.thumbnailUrl}
        className="aspect-[4/3] h-auto w-24 shrink-0 self-start rounded-xl sm:w-36"
      />
      <div className="min-w-0 flex-1">
        <Link
          href={`/products/${product.id}`}
          className="font-display text-xl font-extrabold text-brand-midnight underline-offset-4 outline-none hover:underline focus-visible:underline"
        >
          {product.name}
        </Link>
        <p className="mt-1 text-[15px] text-brand-steel">
          Bought {formatDate(product.purchasedAt)} · You have not reviewed it
          yet.
        </p>
        <button
          type="button"
          aria-expanded={open}
          onClick={onWrite}
          className="mt-3 inline-flex h-11 items-center gap-2 rounded-xl bg-brand-teal px-4 text-[15px] font-semibold text-white outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          <PencilLineIcon aria-hidden="true" className="size-4.5" />
          Write a review
        </button>
      </div>
    </article>
  )
}
