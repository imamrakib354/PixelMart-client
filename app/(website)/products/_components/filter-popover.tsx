"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ChevronDownIcon } from "lucide-react"

import { exploreHref, hrefFromForm } from "../_lib/explore"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

/**
 * One filter button with a panel. The panel fields are named after URL params (`keys`): Apply
 * writes them to the URL (empty fields are removed), Clear removes them. Both reset the page.
 */
export function FilterPopover({
  label,
  icon,
  activeLabel,
  keys,
  children,
}: {
  label: string
  icon: React.ReactNode
  /** Short text for the current value, e.g. "৳500 – ৳2,000"; null when the filter is off. */
  activeLabel: string | null
  keys: string[]
  children: React.ReactNode
}) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [open, setOpen] = useState(false)

  function go(href: string) {
    setOpen(false)
    router.push(href)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    go(
      hrefFromForm(
        searchParams.toString(),
        new FormData(event.currentTarget),
        keys
      )
    )
  }

  function handleClear() {
    go(
      exploreHref(
        searchParams.toString(),
        Object.fromEntries(keys.map((key) => [key, null]))
      )
    )
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={activeLabel ? `${label}: ${activeLabel}` : label}
        className={cn(
          "inline-flex h-12 shrink-0 items-center gap-2.5 rounded-xl border px-4 text-[15px] font-medium whitespace-nowrap transition-colors outline-none hover:border-brand-teal/50 hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal data-[popup-open]:border-brand-teal data-[popup-open]:bg-brand-tint",
          activeLabel
            ? "border-brand-teal bg-brand-tint text-brand-teal-hover"
            : "border-brand-border bg-white text-brand-midnight"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "[&>svg]:size-5",
            activeLabel ? "text-brand-teal" : "text-brand-steel"
          )}
        >
          {icon}
        </span>
        {activeLabel ?? label}
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 text-brand-steel"
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-80 gap-0 rounded-2xl border border-brand-border bg-white p-0 text-brand-midnight shadow-[0_20px_40px_-12px_rgb(16_37_53/0.25)] ring-0"
      >
        <form onSubmit={handleSubmit}>
          <div className="p-4">
            <p className="mb-3 font-display text-base font-bold">{label}</p>
            {children}
          </div>
          <div className="flex items-center justify-between border-t border-brand-border px-4 py-3">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-md px-1 text-sm font-semibold text-brand-steel outline-none hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              Clear
            </button>
            <button
              type="submit"
              className="h-10 rounded-lg bg-brand-teal px-5 text-sm font-semibold text-white transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
            >
              Apply
            </button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}
