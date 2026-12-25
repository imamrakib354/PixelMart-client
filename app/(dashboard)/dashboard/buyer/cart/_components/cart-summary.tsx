import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { formatBdt } from "@/lib/format"
import type { CartItem } from "@/lib/types/cartTypes"
import { cn } from "@/lib/utils"

const buttonClass =
  "mt-4 inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-lg bg-primary px-5 text-base font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:bg-muted-foreground/40"

/** Totals of the chosen products. Checkout calculates them again from the database. */
export function CartSummary({ items }: { items: CartItem[] }) {
  const subtotal = items.reduce((sum, item) => sum + item.pricePaisa, 0)
  const total = items.reduce(
    (sum, item) => sum + (item.discountPricePaisa ?? item.pricePaisa),
    0
  )

  return (
    <section
      aria-labelledby="cart-summary"
      className={cn(cardClass, "p-5 text-base sm:p-6 xl:sticky xl:top-24")}
    >
      <h2
        id="cart-summary"
        className="font-display text-xl font-extrabold tracking-tight text-foreground"
      >
        Order summary
      </h2>
      <dl aria-live="polite" className="mt-4 space-y-3 tabular-nums">
        <div className="flex justify-between gap-4">
          <dt className="text-muted-foreground">
            Subtotal ({items.length}{" "}
            {items.length === 1 ? "product" : "products"})
          </dt>
          <dd className="font-bold text-foreground">{formatBdt(subtotal)}</dd>
        </div>
        {total < subtotal && (
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Discount</dt>
            <dd className="font-semibold text-success">
              −{formatBdt(subtotal - total)}
            </dd>
          </div>
        )}
        <div className="flex items-baseline justify-between gap-4 border-t border-border pt-4">
          <dt className="font-bold text-foreground">Total</dt>
          <dd className="font-display text-3xl font-extrabold tracking-tight text-foreground">
            {formatBdt(total)}
          </dd>
        </div>
      </dl>

      {items.length > 0 ? (
        <Link
          href={`/checkout?ids=${items.map((item) => item.id).join(",")}`}
          className={buttonClass}
        >
          Checkout
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        </Link>
      ) : (
        <button type="button" disabled className={buttonClass}>
          Checkout
        </button>
      )}
      <p className="mt-3 text-sm text-muted-foreground">
        {items.length > 0
          ? "Products you did not choose stay in your cart."
          : "Choose at least one product to continue."}
      </p>
    </section>
  )
}
