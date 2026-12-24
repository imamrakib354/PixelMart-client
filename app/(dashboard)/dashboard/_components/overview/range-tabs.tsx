"use client"

import Link, { useLinkStatus } from "next/link"
import { usePathname, useSearchParams } from "next/navigation"

import { cn } from "@/lib/utils"

const ranges = [3, 6, 12]

/** Fades the label while the new period loads. */
function Label({ children }: { children: React.ReactNode }) {
  const { pending } = useLinkStatus()
  return <span className={cn(pending && "animate-pulse")}>{children}</span>
}

/** 3, 6 or 12 months for the charts. It is a URL value, so the choice survives a reload. */
export function RangeTabs({ value }: { value: number }) {
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function href(months: number) {
    const params = new URLSearchParams(searchParams.toString())
    params.set("months", String(months))
    return `${pathname}?${params.toString()}`
  }

  return (
    <nav
      aria-label="Chart period"
      className="inline-flex rounded-xl border border-border bg-card p-1"
    >
      {ranges.map((months) => (
        <Link
          key={months}
          href={href(months)}
          scroll={false}
          aria-current={months === value ? "true" : undefined}
          aria-label={`Last ${months} months`}
          className={cn(
            "inline-flex h-10 items-center rounded-lg px-4 text-[15px] font-bold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
            months === value
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-accent hover:text-foreground"
          )}
        >
          <Label>{months}M</Label>
        </Link>
      ))}
    </nav>
  )
}
