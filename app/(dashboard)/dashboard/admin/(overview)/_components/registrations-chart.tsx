"use client"

import { useState } from "react"
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { ChartTooltipBox } from "../../../_components/overview/chart-tooltip"
import { GrowthNote } from "../../../_components/overview/growth-note"
import { LegendToggle } from "../../../_components/overview/legend-toggle"
import {
  headingClass,
  mutedClass,
  panelClass,
} from "../../../_components/overview/overview-styles"
import { monthName } from "../../../_lib/list-params"
import type { AdminDashboard } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

type Month = AdminDashboard["registrations"]["monthly"][number]

const series = [
  { key: "buyers", label: "Buyers", color: "var(--series-1)" },
  { key: "sellers", label: "Sellers", color: "var(--series-7)" },
  { key: "admins", label: "Admins", color: "var(--series-4)" },
] as const

type SeriesKey = (typeof series)[number]["key"]

const axis = {
  axisLine: false,
  tickLine: false,
  tick: { fill: "var(--series-text)", fontSize: 13 },
}

/** New accounts per month, stacked by the role each account has today. */
export function RegistrationsChart({
  monthly,
  previous,
  monthCount,
}: {
  monthly: Month[]
  previous: number
  monthCount: number
}) {
  const [hidden, setHidden] = useState<SeriesKey[]>([])
  const total = monthly.reduce(
    (sum, row) => sum + row.buyers + row.sellers + row.admins,
    0
  )

  function toggle(key: SeriesKey) {
    setHidden((current) =>
      current.includes(key)
        ? current.filter((entry) => entry !== key)
        : [...current, key]
    )
  }

  return (
    <section
      aria-labelledby="registrations-heading"
      className={cn(panelClass, "h-full p-5 sm:p-6")}
    >
      <h2 id="registrations-heading" className={headingClass}>
        User registrations
      </h2>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
        <p className={cn("text-[15px]", mutedClass)}>
          {total} new in the last {monthCount} months
        </p>
        <GrowthNote now={total} before={previous} monthCount={monthCount} />
      </div>

      <div className="mt-3 -ml-2.5 flex flex-wrap gap-1">
        {series.map(({ key, label, color }) => (
          <LegendToggle
            key={key}
            label={label}
            color={color}
            shown={!hidden.includes(key)}
            onToggle={() => toggle(key)}
          />
        ))}
      </div>

      <div className="mt-2 h-72">
        <ResponsiveContainer
          width="100%"
          height="100%"
          initialDimension={{ width: 500, height: 288 }}
        >
          <BarChart
            data={monthly}
            margin={{ top: 8, right: 0, bottom: 0, left: 0 }}
          >
            <CartesianGrid vertical={false} stroke="var(--series-grid)" />
            <XAxis
              {...axis}
              dataKey="month"
              tickFormatter={(month: string) =>
                monthName(month, false).slice(0, 3)
              }
              tickMargin={10}
            />
            <YAxis {...axis} width={32} allowDecimals={false} />
            <Tooltip
              cursor={{ fill: "var(--series-grid)", fillOpacity: 0.6 }}
              content={({ active, payload }) => {
                const row = payload?.[0]?.payload as Month | undefined
                if (!active || !row) return null
                return (
                  <ChartTooltipBox
                    title={monthName(row.month)}
                    rows={series.map(({ key, label, color }) => ({
                      label,
                      value: String(row[key]),
                      color,
                    }))}
                  />
                )
              }}
            />
            {series.map(({ key, color }) => (
              <Bar
                key={key}
                dataKey={key}
                stackId="users"
                fill={color}
                // A thin gap in the colour of the card between the stacked parts.
                stroke="var(--series-gap)"
                strokeWidth={1}
                maxBarSize={40}
                radius={4}
                hide={hidden.includes(key)}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <ul className="sr-only">
        {monthly.map((row) => (
          <li key={row.month}>
            {monthName(row.month)}: {row.buyers} buyers, {row.sellers} sellers,{" "}
            {row.admins} admins
          </li>
        ))}
      </ul>
    </section>
  )
}
