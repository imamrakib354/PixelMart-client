import Link from "next/link"
import { CheckIcon, ChevronRightIcon, LockIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const linkClass =
  "rounded-sm font-medium text-brand-teal outline-none hover:text-brand-teal-hover hover:underline focus-visible:ring-2 focus-visible:ring-brand-teal"

const steps = ["Product", "Payment", "Download"]

/** Breadcrumb, page title and where the buyer is in the purchase. */
export function CheckoutHeader({
  items,
}: {
  items: { productId: string; name: string }[]
}) {
  return (
    <header className="space-y-3">
      <nav aria-label="Breadcrumb">
        <ol className="flex min-w-0 items-center gap-1.5 text-[15px]">
          <li className="hidden shrink-0 sm:block">
            <Link href="/products" className={linkClass}>
              Explore Products
            </Link>
          </li>
          <ChevronRightIcon
            aria-hidden="true"
            className="hidden size-4 shrink-0 text-brand-steel sm:block"
          />
          {items.length === 1 && (
            <>
              <li className="min-w-0 truncate">
                <Link
                  href={`/products/${items[0].productId}`}
                  className={linkClass}
                >
                  {items[0].name}
                </Link>
              </li>
              <ChevronRightIcon
                aria-hidden="true"
                className="size-4 shrink-0 text-brand-steel"
              />
            </>
          )}
          <li aria-current="page" className="shrink-0 text-brand-midnight">
            Checkout
          </li>
        </ol>
      </nav>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-brand-midnight">
          Checkout
        </h1>

        <ol aria-label="Progress" className="flex items-center gap-2 text-sm">
          {steps.map((step, index) => (
            <li
              key={step}
              aria-current={index === 1 ? "step" : undefined}
              className="flex items-center gap-2"
            >
              {index > 0 && (
                <span
                  aria-hidden="true"
                  className="h-px w-5 bg-brand-border sm:w-8"
                />
              )}
              <span
                aria-hidden="true"
                className={cn(
                  "flex size-6 items-center justify-center rounded-full text-xs font-bold",
                  index === 0 && "bg-brand-tint text-brand-teal-hover",
                  index === 1 && "bg-brand-teal text-white",
                  index === 2 &&
                    "border border-brand-border bg-white text-brand-steel"
                )}
              >
                {index === 0 ? <CheckIcon className="size-3.5" /> : index + 1}
              </span>
              <span
                className={cn(
                  "font-semibold",
                  index === 1 ? "text-brand-midnight" : "text-brand-steel"
                )}
              >
                {step}
              </span>
            </li>
          ))}
        </ol>

        <span className="inline-flex items-center gap-2 rounded-xl bg-brand-tint px-3.5 py-2 text-sm font-bold text-brand-teal-hover">
          <LockIcon aria-hidden="true" className="size-4" />
          Secure checkout
        </span>
      </div>
    </header>
  )
}
