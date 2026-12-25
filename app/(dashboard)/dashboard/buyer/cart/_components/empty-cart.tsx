import Link from "next/link"

import { cardClass, iconClass } from "../../../_components/dashboard-styles"
import { PixelCart } from "@/components/icons/pixel-icons"
import { cn } from "@/lib/utils"

export function EmptyCart() {
  return (
    <section
      className={cn(
        cardClass,
        "flex flex-col items-center px-6 py-16 text-center"
      )}
    >
      <PixelCart aria-hidden="true" className={cn("size-14", iconClass)} />
      <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-foreground">
        Your cart is empty
      </h2>
      <p className="mt-1 text-base text-muted-foreground">
        Press “Add to cart” on a product to keep it here.
      </p>
      <Link
        href="/products"
        className="mt-6 inline-flex h-12 items-center rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
      >
        Explore products
      </Link>
    </section>
  )
}
