import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"

import { iconClass } from "../../../_components/dashboard-styles"
import { CoverFan } from "./cover-fan"
import { AnimatedNumber } from "../../../_components/overview/animated-number"
import {
  mutedClass,
  strongClass,
} from "../../../_components/overview/overview-styles"
import {
  PixelBag,
  PixelDownload,
  PixelReview,
  PixelWallet,
} from "@/components/icons/pixel-icons"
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
      icon: PixelBag,
      href: "/dashboard/buyer/purchases?payment=paid",
      value: stats.purchases,
    },
    {
      label: "Total spent",
      icon: PixelWallet,
      href: "/dashboard/buyer/purchases?payment=paid",
      value: stats.spentPaisa,
      money: true,
    },
    {
      label: "Ready to download",
      icon: PixelDownload,
      href: "#downloads",
      value: stats.downloadable,
    },
    {
      label: "Published reviews",
      icon: PixelReview,
      href: "/dashboard/buyer/reviews?tab=published",
      value: stats.publishedReviews,
    },
  ]

  return (
    <section
      aria-labelledby="library-heading"
      className="overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-[#fff6e9] via-[#f6fbfa] to-accent shadow-[0_8px_24px_-16px_rgb(var(--shadow-ink)/0.25)] dark:from-[#2a2630] dark:via-card dark:to-[#0d3539]"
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
            className="group mt-5 inline-flex h-12 items-center gap-2 rounded-lg bg-brand-midnight px-5 font-semibold text-white transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 dark:bg-primary dark:text-primary-foreground dark:hover:bg-primary-hover"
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

      <ul className="grid grid-cols-2 gap-px border-t border-border/70 bg-border/70 lg:grid-cols-4">
        {figures.map(({ label, icon: Icon, href, value, money }) => (
          <li key={label} className="bg-card/85">
            <Link
              href={href}
              className="flex h-full flex-col gap-1 px-4 py-4 transition-colors outline-none hover:bg-card focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset sm:px-6"
            >
              <span
                className={cn(
                  "flex items-center gap-2 text-[15px]",
                  mutedClass
                )}
              >
                <Icon
                  aria-hidden="true"
                  className={cn("size-5 shrink-0", iconClass)}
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
