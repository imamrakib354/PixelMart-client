"use client"

import { useId, useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import { m } from "motion/react"
import {
  ArrowRightIcon,
  LoaderCircleIcon,
  SearchIcon,
  XIcon,
} from "lucide-react"

import { pressTransition } from "@/lib/motion"
import { cn } from "@/lib/utils"

type SearchFieldProps = {
  /** `hero` is the large overlapping panel; `page` is the Explore header field. */
  variant?: "hero" | "page"
  /** Pre-fills the input (e.g. the `search` param on Explore). Pass `key={initialQuery}` to resync on URL change. */
  initialQuery?: string
  placeholder?: string
  /** Route that receives `?search=<keyword>`. */
  action?: string
  /** Current query string to keep (Explore filters and sort); the page number is always reset. */
  keepParams?: string
  className?: string
}

const variants = {
  hero: {
    form: "rounded-2xl bg-white p-3 shadow-[0_6px_0_-1px_var(--brand-border),0_24px_48px_-16px_rgb(16_37_53/0.28)]",
    field: "h-14 md:h-[60px]",
    button: "h-14 w-14 md:h-[60px] md:w-auto md:px-8 text-base",
  },
  page: {
    form: "rounded-xl border border-brand-border bg-white p-1.5 shadow-[0_1px_2px_rgb(16_37_53/0.06)]",
    field: "h-12",
    button: "h-12 w-12 md:w-auto md:px-6 text-[15px]",
  },
} as const

/**
 * Reusable product search: trims, then navigates to `/products?search=<keyword>`, keeping
 * `keepParams`. An empty submit removes the current search, or just focuses the field.
 */
export function SearchField({
  variant = "hero",
  initialQuery = "",
  placeholder = "Search products, creators, Figma, React, or asset types...",
  action = "/products",
  keepParams = "",
  className,
}: SearchFieldProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const [query, setQuery] = useState(initialQuery)
  const [isPending, startTransition] = useTransition()
  const styles = variants[variant]

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const keyword = query.trim()
    const params = new URLSearchParams(keepParams)

    // Empty submit with no search to remove keeps the user here and returns focus to the field.
    if (!keyword && !params.has("search")) {
      inputRef.current?.focus()
      return
    }

    if (keyword) params.set("search", keyword)
    else params.delete("search")
    params.delete("page")
    const queryString = params.toString()

    startTransition(() => {
      router.push(queryString ? `${action}?${queryString}` : action)
    })
  }

  function handleClear() {
    setQuery("")
    inputRef.current?.focus()
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={cn(
        "flex items-center gap-2 transition-shadow duration-150 focus-within:ring-2 focus-within:ring-brand-teal focus-within:ring-offset-0",
        styles.form,
        className
      )}
    >
      <div className="relative min-w-0 flex-1">
        <label htmlFor={inputId} className="sr-only">
          Search products
        </label>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand-steel"
        />
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          inputMode="search"
          enterKeyHint="search"
          autoComplete="off"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full truncate rounded-lg bg-transparent pr-11 pl-12 text-base text-brand-midnight outline-none placeholder:text-brand-steel",
            styles.field
          )}
        />
        {query && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="absolute top-1/2 right-2 inline-flex size-8 -translate-y-1/2 items-center justify-center rounded-md text-brand-steel transition-colors duration-150 outline-none hover:bg-brand-tint hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </button>
        )}
      </div>

      <m.button
        type="submit"
        disabled={isPending}
        whileTap={{ scale: 0.97, transition: pressTransition }}
        className={cn(
          "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-brand-teal font-semibold text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white active:bg-brand-teal-active disabled:opacity-80",
          styles.button
        )}
      >
        <span className="sr-only md:not-sr-only">Search</span>
        {isPending ? (
          <LoaderCircleIcon
            aria-hidden="true"
            className="size-5 animate-spin motion-reduce:animate-none"
          />
        ) : (
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        )}
      </m.button>
    </form>
  )
}
