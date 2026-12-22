import Link from "next/link"
import { ArrowUpRightIcon, ChevronRightIcon } from "lucide-react"

import {
  headingClass,
  mutedClass,
  panelClass,
  strongClass,
  textLinkClass,
} from "../../../_components/overview/overview-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { shortOrderId } from "../../../_lib/order-status"
import { formatBdt, formatDate } from "@/lib/format"
import type { RecentPurchase } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** The last five paid orders. Each one opens in My Purchases. */
export function RecentPurchases({
  purchases,
}: {
  purchases: RecentPurchase[]
}) {
  return (
    <section
      aria-labelledby="purchases-heading"
      className={cn(panelClass, "h-full p-5 sm:p-6")}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="purchases-heading" className={headingClass}>
          Recent purchases
        </h2>
        <Link href="/dashboard/buyer/purchases" className={textLinkClass}>
          View all
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {purchases.length === 0 ? (
        <p className={cn("py-12 text-center", mutedClass)}>
          No purchases yet. Paid orders appear here.
        </p>
      ) : (
        <ul className="mt-3 divide-y divide-brand-border dark:divide-white/10">
          {purchases.map((purchase) => (
            <li key={purchase.id}>
              <Link
                href={`/dashboard/buyer/purchases?search=${purchase.id}`}
                className="group -mx-2 flex items-center gap-3 rounded-xl px-2 py-3.5 transition-colors outline-none hover:bg-brand-tint/50 focus-visible:ring-2 focus-visible:ring-brand-teal sm:gap-4 dark:hover:bg-white/5"
              >
                <ProductThumb
                  src={purchase.items[0].thumbnailUrl}
                  className="h-12 w-16 sm:h-14 sm:w-[74px]"
                />
                <span className="min-w-0 flex-1">
                  <span className={cn("line-clamp-2 font-bold", strongClass)}>
                    {purchase.items[0].name}
                    {purchase.items.length > 1 &&
                      ` +${purchase.items.length - 1} more`}
                  </span>
                  <span className={cn("block text-sm", mutedClass)}>
                    {shortOrderId(purchase.id)} · {formatDate(purchase.paidAt)}
                  </span>
                </span>
                <span
                  className={cn(
                    "font-display font-extrabold tabular-nums sm:text-lg",
                    strongClass
                  )}
                >
                  {formatBdt(purchase.totalPaisa)}
                </span>
                <ChevronRightIcon
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 transition-transform group-hover:translate-x-0.5",
                    mutedClass
                  )}
                />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
