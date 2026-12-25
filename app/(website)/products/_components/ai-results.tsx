"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"
import { SparklesIcon } from "lucide-react"

import { ExploreProductCard } from "@/components/product/explore-product-card"
import { ProductGridSkeleton } from "./product-grid-skeleton"
import { readAiSearch, type AiSearch } from "@/lib/ai-search"

// The saved search only changes together with the page, so there is nothing to subscribe to.
const subscribe = () => () => {}

/** Products the AI chose for the visitor's description (Explore with `?ai=<id>`). */
export function AiResults({ id }: { id: string }) {
  // Session storage exists only in the browser: the server renders the skeleton first.
  const saved = useSyncExternalStore(subscribe, readAiSearch, () => undefined)
  if (saved === undefined) return <ProductGridSkeleton />

  const search: AiSearch | null = saved ? JSON.parse(saved) : null
  const found = search?.id === id ? search : null

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
            <SparklesIcon aria-hidden="true" className="size-5 text-primary" />
            {found?.products.length === 0
              ? "No matching products"
              : found?.products.some((product) => product.reason)
                ? "Suggested by PixelMart AI"
                : "Search results"}
          </h2>
          <Link
            href="/products"
            className="rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
          >
            Browse all products
          </Link>
        </div>
        {found && (
          <p className="mt-3 text-sm break-words text-muted-foreground">
            You asked: {found.message}
          </p>
        )}
        <p className="mt-1.5 text-base text-foreground">
          {found
            ? found.answer
            : "These suggestions are no longer saved. Describe what you need in the search box again."}
        </p>
      </div>

      {found && (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {found.products.map(({ reason, ...product }) => (
            <li key={product.id} className="flex flex-col gap-3">
              <div className="flex-1">
                <ExploreProductCard product={product} />
              </div>
              {/* No reason when the simple search answered instead of the AI. */}
              {reason && (
                <p className="flex gap-2 rounded-xl bg-accent px-4 py-3 text-sm text-foreground">
                  <SparklesIcon
                    aria-hidden="true"
                    className="mt-0.5 size-4 shrink-0 text-primary"
                  />
                  {reason}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
