import Image from "next/image"

import { StatusPill } from "../../_components/status-pill"
import { statusLabels, statusTones } from "../_lib/product-status"
import type { SampleProduct } from "../_lib/sample-products"

/** Product thumbnail, name, seller, category and status. Shown at the top of the reject and archive dialogs. */
export function ProductSummary({ product }: { product: SampleProduct }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-brand-tint/60 p-3">
      <span className="relative size-[72px] shrink-0 overflow-hidden rounded-lg bg-brand-tint">
        <Image
          src={`/demo/products/${product.image}.svg`}
          alt=""
          fill
          sizes="72px"
          unoptimized
          className="object-cover"
        />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg font-extrabold text-brand-midnight">
          {product.name}
        </p>
        <p className="truncate text-base text-brand-steel">
          {product.seller} · {product.category}
        </p>
      </div>
      <StatusPill tone={statusTones[product.status]}>
        {statusLabels[product.status]}
      </StatusPill>
    </div>
  )
}
