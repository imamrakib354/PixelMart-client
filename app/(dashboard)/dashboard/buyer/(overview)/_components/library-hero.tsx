import Link from "next/link"
import {
  ArrowRightIcon,
  DownloadIcon,
  ShoppingBagIcon,
  StarIcon,
  WalletIcon,
} from "lucide-react"

import { CoverFan } from "./cover-fan"
import { AnimatedNumber } from "../../../_components/overview/animated-number"
import {
  mutedClass,
  strongClass,
} from "../../../_components/overview/overview-styles"
import type { BuyerDashboard, RecentPurchase } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** Greeting with a fan of the latest covers, and the buyer's four figures. */
export function LibraryHero({
  name,
  stats,
  covers,
}: {
  name: string
  stats: BuyerDashboard["stats"]
  covers: RecentPurchase["items"]
}) {
  const figures = [
    {
      label: "Purchases",
      icon: ShoppingBagIcon,
      href: "/dashboard/buyer/purchases?payment=paid",
      value: stats.purchases,
    },
    {
      label: "Total spent",
      icon: WalletIcon,
      href: "/dashboard/buyer/purchases?payment=paid",
      value: stats.spentPaisa,
      money: true,
    },
    {
      label: "Ready to download",
      icon: DownloadIcon,
      href: "#downloads",
      value: stats.downloadable,
    },
    {
      label: "Published reviews",
      icon: StarIcon,
      href: "/dashboard/buyer/reviews?tab=published",
      value: stats.publishedReviews,
    },
  ]

  return (
    <section
      aria-labelledby="library-heading"
      className="overflow-hidden rounded-3xl border border-brand-border bg-gradient-to-br from-[#fff6e9] via-[#f6fbfa] to-brand-tint shadow-[0_8px_24px_-16px_rgb(16_37_53/0.25)] dark:border-white/10 dark:from-[#2a2a38] dark:via-[#132b3b] dark:to-[#0d3b42]"
    >
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-6 px-6 pt-7 pb-6 sm:px-8">
        <div className="min-w-0 flex-1 basis-72">
          <h1
            id="library-heading"
            className={cn(
              "font-display text-3xl font-extrabold tracking-tight sm:text-4xl",
              strongClass
            )}
          >
            {name}&apos;s library
          </h1>
          <p className={cn("mt-2 max-w-md text-base", mutedClass)}>
            {stats.downloadable > 0
              ? "Everything you bought is yours to download, as often as you like."
              : "Products you buy appear here, ready to download."}
          </p>
          <Link
            href="/products"
            className="group mt-5 inline-flex h-12 items-center gap-2 rounded-xl bg-brand-midnight px-5 font-bold text-white transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 dark:bg-brand-teal"
          >
            Explore products
            <ArrowRightIcon
              aria-hidden="true"
              className="size-5 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
        {covers.length > 0 && <CoverFan covers={covers} />}
      </div>

      <ul className="grid grid-cols-2 gap-px border-t border-brand-border/70 bg-brand-border/70 lg:grid-cols-4 dark:border-white/10 dark:bg-white/10">
        {figures.map(({ label, icon: Icon, href, value, money }) => (
          <li key={label} className="bg-white/85 dark:bg-[#132b3b]">
            <Link
              href={href}
              className="flex h-full flex-col gap-1 px-4 py-4 transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-inset sm:px-6 dark:hover:bg-white/5"
            >
              <span
                className={cn(
                  "flex items-center gap-2 text-[15px]",
                  mutedClass
                )}
              >
                <Icon
                  aria-hidden="true"
                  className="size-4.5 shrink-0 text-brand-teal dark:text-brand-turquoise"
                />
                {label}
              </span>
              <span
                className={cn(
                  "font-display text-2xl font-extrabold tracking-tight sm:text-3xl",
                  strongClass
                )}
              >
                <AnimatedNumber value={value} money={money} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
