"use client"

import { useId, useState } from "react"
import { useRouter } from "next/navigation"
import {
  Area,
  Bar,
  CartesianGrid,
  ComposedChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"

import { ChartTooltipBox } from "./chart-tooltip"
import { LegendToggle } from "./legend-toggle"
import { monthDates, monthName } from "../../_lib/list-params"
import { formatBdt, formatCount } from "@/lib/format"

export type MoneyMonth = { month: string; paisa: number; count: number }

/** 2500000 paisa -> "৳25k" */
function shortMoney(paisa: number) {
  const taka = paisa / 100
  return taka >= 1000 ? `৳${formatCount(taka / 1000)}k` : `৳${taka}`
}

/**
 * Money as an area and a count as bars, one point per month. The two have their own axis: money on
 * the left, the count on the right. The legend hides or shows either of them.
 */
export function MoneyChart({
  data,
  moneyLabel,
  countLabel,
  onDark = false,
  monthsLinkTo,
}: {
  data: MoneyMonth[]
  moneyLabel: string
  countLabel: string
  /** For the dark revenue panel. */
  onDark?: boolean
  /** A page with ?from=&to= dates. Choosing a month opens that month there. */
  monthsLinkTo?: string
}) {
  const router = useRouter()
  const gradientId = useId()
  // Only one can be hidden, so the chart is never empty.
  const [hidden, setHidden] = useState<"money" | "count" | null>(null)
  const toggle = (series: "money" | "count") =>
    setHidden((current) => (current === series ? null : series))

  const moneyColor = onDark ? "var(--brand-turquoise)" : "var(--series-1)"
  const countColor = onDark ? "#9b8cf5" : "var(--series-7)"
  const textColor = onDark ? "#b4c8d0" : "var(--series-text)"
  const gridColor = onDark ? "rgb(255 255 255 / 0.12)" : "var(--series-grid)"
  const axis = {
    axisLine: false,
    tickLine: false,
    tick: { fill: textColor, fontSize: 13 },
  }
  const isEmpty = data.every((entry) => !entry.paisa && !entry.count)

  return (
    <div>
      <div className="flex flex-wrap gap-1">
        <LegendToggle
          label={moneyLabel}
          color={moneyColor}
          shown={hidden !== "money"}
          onToggle={() => toggle("money")}
          onDark={onDark}
        />
        <LegendToggle
          label={countLabel}
          color={countColor}
          shown={hidden !== "count"}
          onToggle={() => toggle("count")}
          onDark={onDark}
        />
      </div>

      <div className="relative mt-2 h-64 sm:h-72">
        <ResponsiveContainer
          width="100%"
          height="100%"
          initialDimension={{ width: 600, height: 280 }}
        >
          <ComposedChart
            data={data}
            margin={{ top: 12, right: 0, bottom: 0, left: 0 }}
            style={monthsLinkTo ? { cursor: "pointer" } : undefined}
            onClick={({ activeLabel }) => {
              if (!monthsLinkTo || !activeLabel) return
              const { from, to } = monthDates(String(activeLabel))
              router.push(`${monthsLinkTo}?from=${from}&to=${to}`)
            }}
          >
            <defs>
              <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={moneyColor} stopOpacity={0.4} />
                <stop offset="100%" stopColor={moneyColor} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} stroke={gridColor} />
            <XAxis
              {...axis}
              dataKey="month"
              tickFormatter={(month: string) =>
                monthName(month, false).slice(0, 3)
              }
              tickMargin={10}
            />
            <YAxis
              {...axis}
              yAxisId="money"
              width={52}
              tickFormatter={shortMoney}
              domain={[0, isEmpty ? 100_000 : "auto"]}
              hide={hidden === "money"}
            />
            <YAxis
              {...axis}
              yAxisId="count"
              orientation="right"
              width={32}
              allowDecimals={false}
              domain={[0, isEmpty ? 4 : "auto"]}
              hide={hidden === "count"}
            />
            <Tooltip
              cursor={{ fill: gridColor, stroke: gridColor }}
              content={({ active, payload }) => {
                const entry = payload?.[0]?.payload as MoneyMonth | undefined
                if (!active || !entry) return null
                return (
                  <ChartTooltipBox
                    title={monthName(entry.month)}
                    rows={[
                      {
                        label: moneyLabel,
                        value: formatBdt(entry.paisa),
                        color: moneyColor,
                      },
                      {
                        label: countLabel,
                        value: formatCount(entry.count),
                        color: countColor,
                      },
                    ]}
                    note={
                      monthsLinkTo ? "Select to open this month" : undefined
                    }
                  />
                )
              }}
            />
            <Bar
              yAxisId="count"
              dataKey="count"
              fill={countColor}
              fillOpacity={0.75}
              maxBarSize={34}
              radius={[6, 6, 0, 0]}
              hide={hidden === "count"}
            />
            <Area
              yAxisId="money"
              dataKey="paisa"
              type="monotone"
              stroke={moneyColor}
              strokeWidth={2.5}
              fill={`url(#${gradientId})`}
              dot={{ r: 4, fill: moneyColor, strokeWidth: 0, fillOpacity: 1 }}
              activeDot={{ r: 6, stroke: "white", strokeWidth: 2 }}
              hide={hidden === "money"}
            />
          </ComposedChart>
        </ResponsiveContainer>
        {isEmpty && (
          <p
            className="absolute inset-0 flex items-center justify-center pb-8 text-[15px] font-semibold"
            style={{ color: textColor }}
          >
            No verified sales in this period
          </p>
        )}
      </div>

      {/* The same figures for screen readers. */}
      <ul className="sr-only">
        {data.map((entry) => (
          <li key={entry.month}>
            {monthName(entry.month)}: {moneyLabel} {formatBdt(entry.paisa)},{" "}
            {countLabel} {entry.count}
          </li>
        ))}
      </ul>
    </div>
  )
}
