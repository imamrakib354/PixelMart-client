import Image from "next/image"

import { StatusPill } from "../../../_components/status-pill"
import { statusLabels, statusTones } from "../../../_lib/product-status"
import type { AdminProduct } from "@/lib/types/adminTypes"

/** Product thumbnail, name, seller, category and status. Shown at the top of the reject and archive dialogs. */
export function ProductSummary({ product }: { product: AdminProduct }) {
  return (
    <div className="flex items-center gap-4 rounded-xl bg-accent/60 p-3">
      <span className="relative size-[72px] shrink-0 overflow-hidden rounded-lg bg-accent">
        <Image
          src={product.thumbnailUrl}
          alt=""
          fill
          sizes="72px"
          unoptimized
          className="object-cover"
        />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg font-extrabold text-foreground">
          {product.name}
        </p>
        <p className="truncate text-base text-muted-foreground">
          {product.sellerName} · {product.categoryName}
        </p>
      </div>
      <StatusPill tone={statusTones[product.status]}>
        {statusLabels[product.status]}
      </StatusPill>
    </div>
  )
}
