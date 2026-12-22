import Link from "next/link"
import {
  ArrowUpRightIcon,
  LayersIcon,
  PackageCheckIcon,
  StarIcon,
  WalletIcon,
} from "lucide-react"

import { FilterBar } from "../../../_components/filter-bar"
import { SelectBox } from "../../../_components/filter-fields"
import { AnimatedNumber } from "../../../_components/overview/animated-number"
import { GrowthNote } from "../../../_components/overview/growth-note"
import { MoneyChart } from "../../../_components/overview/money-chart"
import {
  headingClass,
  mutedClass,
  panelClass,
  strongClass,
} from "../../../_components/overview/overview-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { formatBdt } from "@/lib/format"
import type { SellerDashboard } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** All-time figures and the monthly chart, for the whole store or for one chosen product. */
export function PerformancePanel({ data }: { data: SellerDashboard }) {
  const { performance, selected, monthCount } = data
  const { rating, monthly, previous } = performance
  const earned = monthly.reduce((sum, row) => sum + row.earningsPaisa, 0)
  const sold = monthly.reduce((sum, row) => sum + row.units, 0)

  // A product that is not in the list (for example a pending one) is added while it is open.
  const options = [...data.productOptions]
  if (selected && !options.some((option) => option.id === selected.id)) {
    options.push({ id: selected.id, name: selected.name })
  }

  const figures = [
    {
      label: "Est. net earnings",
      icon: WalletIcon,
      href: "/dashboard/seller/earnings",
      value: <AnimatedNumber value={performance.earningsPaisa} money />,
      note: "90% of each sale",
    },
    {
      label: "Units sold",
      icon: PackageCheckIcon,
      href: "/dashboard/seller/sales",
      value: <AnimatedNumber value={performance.units} />,
      note: "In verified paid orders",
    },
    {
      label: "Average rating",
      icon: StarIcon,
      href: `/dashboard/seller/reviews${selected && rating.count ? `?productId=${selected.id}` : ""}`,
      value: rating.count ? `${rating.average.toFixed(1)} / 5` : "—",
      note: rating.count
        ? `${rating.count} published ${rating.count === 1 ? "review" : "reviews"}`
        : "No reviews yet",
    },
  ]

  return (
    <section
      id="performance"
      aria-labelledby="performance-heading"
      className={cn(panelClass, "h-full scroll-mt-28 overflow-hidden")}
    >
      <div className="bg-gradient-to-r from-violet-100/70 via-brand-tint/70 to-brand-tint p-5 sm:p-6 dark:from-violet-400/15 dark:via-brand-teal/15 dark:to-brand-teal/20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3.5">
            {selected ? (
              <ProductThumb
                src={selected.thumbnailUrl}
                className="h-14 w-[74px] rounded-xl shadow-sm"
              />
            ) : (
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-xl bg-white text-violet-600 shadow-sm dark:bg-white/10 dark:text-violet-300">
                <LayersIcon aria-hidden="true" className="size-7" />
              </span>
            )}
            <div className="min-w-0">
              <h2 id="performance-heading" className={headingClass}>
                {selected ? selected.name : "Whole store"}
              </h2>
              {selected ? (
                <Link
                  href={`/dashboard/seller${monthCount === 6 ? "" : `?months=${monthCount}`}`}
                  scroll={false}
                  className="text-[15px] font-bold text-brand-teal-hover underline underline-offset-4 dark:text-brand-turquoise"
                >
                  Show the whole store
                </Link>
              ) : (
                <p className={cn("text-[15px]", mutedClass)}>
                  All your products together
                </p>
              )}
            </div>
          </div>
          <FilterBar className="[&_select]:max-w-72">
            <SelectBox
              name="productId"
              label="Show performance of"
              icon={LayersIcon}
              defaultValue={selected?.id ?? ""}
              options={[
                { value: "", label: "Whole store" },
                ...options.map(({ id, name }) => ({ value: id, label: name })),
              ]}
            />
          </FilterBar>
        </div>

        <ul className="mt-5 grid gap-3 sm:grid-cols-3">
          {figures.map(({ label, icon: Icon, href, value, note }) => (
            <li key={label}>
              <Link
                href={href}
                className="group block h-full rounded-xl bg-white/80 p-4 transition-colors outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal dark:bg-white/5 dark:hover:bg-white/10"
              >
                <span
                  className={cn(
                    "flex items-center gap-1.5 text-[15px]",
                    mutedClass
                  )}
                >
                  <Icon aria-hidden="true" className="size-4.5" />
                  {label}
                  <ArrowUpRightIcon
                    aria-hidden="true"
                    className="ml-auto size-4 opacity-40 transition-opacity group-hover:opacity-100"
                  />
                </span>
                <span
                  className={cn(
                    "mt-1 block font-display text-3xl font-extrabold tracking-tight",
                    strongClass
                  )}
                >
                  {value}
                </span>
                <span className={cn("block text-sm", mutedClass)}>{note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="p-5 sm:p-6">
        <h3 className={cn("font-bold", strongClass)}>
          Last {monthCount} months: {formatBdt(earned)} earned from {sold}{" "}
          {sold === 1 ? "sale" : "sales"}
        </h3>
        <div className="mt-1 mb-2">
          <GrowthNote
            now={earned}
            before={previous.earningsPaisa}
            monthCount={monthCount}
          />
        </div>
        <MoneyChart
          data={monthly.map((row) => ({
            month: row.month,
            paisa: row.earningsPaisa,
            count: row.units,
          }))}
          moneyLabel="Net earnings"
          countLabel="Units sold"
          monthsLinkTo="/dashboard/seller/sales"
        />
      </div>
    </section>
  )
}
