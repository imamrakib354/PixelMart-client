"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ChevronRightIcon } from "lucide-react"
import { Pie, PieChart, ResponsiveContainer } from "recharts"

import { mutedClass, strongClass } from "./overview-styles"
import { formatCount } from "@/lib/format"
import { cn } from "@/lib/utils"

export type DonutSlice = {
  label: string
  value: number
  color: string
  /** The list this slice stands for. */
  href: string
}

/**
 * Ring with its legend. Pointing at a slice or its legend row highlights both and shows the number
 * in the middle; choosing either opens the matching list.
 */
export function DonutChart({
  slices,
  totalLabel,
  half = false,
  className,
}: {
  slices: DonutSlice[]
  /** Under the total, e.g. "products". */
  totalLabel: string
  /** A half ring instead of a full one. */
  half?: boolean
  /** Layout of the ring and the legend. */
  className?: string
}) {
  const router = useRouter()
  const [active, setActive] = useState<number | null>(null)
  const total = slices.reduce((sum, slice) => sum + slice.value, 0)
  const percent = (value: number) =>
    total ? Math.round((value / total) * 100) : 0
  const current = active === null ? null : slices[active]

  // Recharts reads each slice's colour and opacity from its data. An empty ring stays grey.
  const data = total
    ? slices.map((slice, index) => ({
        label: slice.label,
        value: slice.value,
        fill: slice.color,
        fillOpacity: active === null || active === index ? 1 : 0.3,
      }))
    : [{ label: "None", value: 1, fill: "var(--series-grid)" }]

  return (
    <div className={className}>
      <div
        className={cn(
          "relative mx-auto w-full max-w-60",
          half ? "h-34" : "h-56"
        )}
      >
        <ResponsiveContainer
          width="100%"
          height="100%"
          initialDimension={{ width: 240, height: half ? 136 : 224 }}
        >
          <PieChart accessibilityLayer={false}>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy={half ? "96%" : "50%"}
              startAngle={half ? 180 : 90}
              endAngle={half ? 0 : -270}
              innerRadius={half ? 82 : 70}
              outerRadius={half ? 114 : 104}
              paddingAngle={
                slices.filter((slice) => slice.value).length > 1 ? 2 : 0
              }
              cornerRadius={5}
              stroke="none"
              rootTabIndex={-1}
              onMouseEnter={(_, index) => total && setActive(index)}
              onMouseLeave={() => setActive(null)}
              onClick={(_, index) => total && router.push(slices[index].href)}
              className={total ? "cursor-pointer" : undefined}
            />
          </PieChart>
        </ResponsiveContainer>
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 text-center",
            half ? "bottom-0" : "top-1/2 -translate-y-1/2"
          )}
        >
          <p
            className={cn(
              "font-display text-4xl leading-none font-extrabold tabular-nums",
              strongClass
            )}
          >
            {formatCount(current ? current.value : total)}
          </p>
          <p className={cn("mx-auto mt-1 max-w-28 text-sm", mutedClass)}>
            {current ? current.label : totalLabel}
          </p>
        </div>
      </div>

      <ul className="min-w-0 flex-1">
        {slices.map((slice, index) => (
          <li key={slice.label}>
            <Link
              href={slice.href}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(index)}
              onBlur={() => setActive(null)}
              className={cn(
                "flex min-h-10 items-center gap-3 rounded-lg px-3 text-[15px] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                strongClass,
                active === index && "bg-brand-tint dark:bg-white/10"
              )}
            >
              <span
                aria-hidden="true"
                className="size-3 shrink-0 rounded-[4px]"
                style={{ background: slice.color }}
              />
              <span className="min-w-0 flex-1 truncate font-medium">
                {slice.label}
              </span>
              <span className="font-bold tabular-nums">{slice.value}</span>
              <span
                className={cn(
                  "w-10 text-right text-sm tabular-nums",
                  mutedClass
                )}
              >
                {percent(slice.value)}%
              </span>
              <ChevronRightIcon
                aria-hidden="true"
                className={cn("size-4 shrink-0", mutedClass)}
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
