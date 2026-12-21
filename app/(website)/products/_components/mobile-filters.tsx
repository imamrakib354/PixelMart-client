"use client"

import { useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { SlidersHorizontalIcon } from "lucide-react"

import { FileTypeFields } from "./file-type-fields"
import { PriceFields } from "./price-fields"
import { RatingFields } from "./rating-fields"
import { exploreHref, hrefFromForm } from "../_lib/explore"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

const filterKeys = ["minPrice", "maxPrice", "rating", "fileType"]

/** Phone filter drawer: the same price, rating and file type fields and URL params as the desktop panels. */
export function MobileFilters({
  minPrice,
  maxPrice,
  rating,
  fileType,
  params,
  activeCount,
}: {
  minPrice: string
  maxPrice: string
  rating: string
  fileType: string
  params: string
  /** Number of these filters that are on (shown on the button). */
  activeCount: number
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
        filterKeys
      )
    )
  }

  function handleClear() {
    go(
      exploreHref(
        searchParams.toString(),
        Object.fromEntries(filterKeys.map((key) => [key, null]))
      )
    )
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger className="inline-flex h-12 flex-1 items-center justify-center gap-2.5 rounded-xl border border-brand-border bg-white px-4 text-[15px] font-semibold text-brand-midnight outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal">
        <SlidersHorizontalIcon
          aria-hidden="true"
          className="size-5 text-brand-steel"
        />
        Filters
        {activeCount > 0 && (
          <span className="inline-flex size-6 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
            {activeCount}
          </span>
        )}
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="max-h-[88dvh] gap-0 rounded-t-3xl bg-white text-brand-midnight"
      >
        <SheetHeader className="border-b border-brand-border px-5 pt-5 pb-4">
          <SheetTitle className="font-display text-xl font-bold text-brand-midnight">
            Filters
          </SheetTitle>
          <SheetDescription className="text-brand-steel">
            Narrow the products by price, rating and file type.
          </SheetDescription>
        </SheetHeader>
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto px-5 py-5">
            <section>
              <h3 className="mb-3 font-display text-base font-bold">
                Price range
              </h3>
              <PriceFields min={minPrice} max={maxPrice} params={params} />
            </section>
            <section>
              <h3 className="mb-2 font-display text-base font-bold">Rating</h3>
              <RatingFields value={rating} />
            </section>
            <section>
              <h3 className="mb-3 font-display text-base font-bold">
                File type
              </h3>
              <FileTypeFields value={fileType} />
            </section>
          </div>
          <div className="flex gap-3 border-t border-brand-border px-5 py-4">
            <button
              type="button"
              onClick={handleClear}
              className="h-12 flex-1 rounded-xl border border-brand-border text-[15px] font-semibold text-brand-midnight outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              Clear all
            </button>
            <button
              type="submit"
              className="h-12 flex-1 rounded-xl bg-brand-teal text-[15px] font-semibold text-white outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
            >
              Show results
            </button>
          </div>
        </form>
      </SheetContent>
    </Sheet>
  )
}
