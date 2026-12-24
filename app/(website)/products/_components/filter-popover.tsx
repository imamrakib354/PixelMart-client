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
          "inline-flex h-12 shrink-0 items-center gap-2.5 rounded-xl border px-4 text-[15px] font-medium whitespace-nowrap transition-colors outline-none hover:border-primary/50 hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring data-[popup-open]:border-primary data-[popup-open]:bg-accent",
          activeLabel
            ? "border-primary bg-accent text-accent-foreground"
            : "border-border bg-card text-foreground"
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "[&>svg]:size-5",
            activeLabel ? "text-primary" : "text-muted-foreground"
          )}
        >
          {icon}
        </span>
        {activeLabel ?? label}
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 text-muted-foreground"
        />
      </PopoverTrigger>
      <PopoverContent
        align="start"
        sideOffset={8}
        className="w-80 gap-0 rounded-2xl border border-border bg-popover p-0 text-foreground shadow-popover ring-0"
      >
        <form onSubmit={handleSubmit}>
          <div className="p-4">
            <p className="mb-3 font-display text-base font-bold">{label}</p>
            {children}
          </div>
          <div className="flex items-center justify-between border-t border-border px-4 py-3">
            <button
              type="button"
              onClick={handleClear}
              className="rounded-md px-1 text-sm font-semibold text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
            >
              Clear
            </button>
            <button
              type="submit"
              className="h-10 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition-colors outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Apply
            </button>
          </div>
        </form>
      </PopoverContent>
    </Popover>
  )
}
