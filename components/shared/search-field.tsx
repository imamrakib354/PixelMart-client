"use client"

import { useId, useRef } from "react"
import { m } from "motion/react"
import {
  ArrowRightIcon,
  CodeXmlIcon,
  LoaderCircleIcon,
  PresentationIcon,
  ShapesIcon,
  SparklesIcon,
  XIcon,
} from "lucide-react"

import { useAiSearch } from "@/hooks/use-ai-search"
import { pressTransition } from "@/lib/motion"

const suggestions = [
  { label: "Figma UI kits", icon: ShapesIcon },
  { label: "React dashboards", icon: CodeXmlIcon },
  { label: "Pitch decks", icon: PresentationIcon },
]

/** The AI search of the Explore page. The homepage hero has its own, larger form. */
export function SearchField({ className }: { className?: string }) {
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const { query, setQuery, error, isAsking, search, searchFor, clear } =
    useAiSearch()

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isAsking) search(query)
  }

  function handleClear() {
    clear()
    inputRef.current?.focus()
  }

  return (
    <div className={className}>
      <form
        role="search"
        onSubmit={handleSubmit}
        className="flex h-15 items-center gap-2 rounded-full border border-border bg-card pr-2 pl-5 shadow-[0_14px_30px_-14px_rgb(var(--shadow-ink)/0.25)] focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand-turquoise sm:pr-3 sm:pl-7"
      >
        <SparklesIcon
          aria-hidden="true"
          className="size-6 shrink-0 text-primary"
        />
        <label htmlFor={inputId} className="sr-only">
          Search products with AI
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="text"
          enterKeyHint="search"
          autoComplete="off"
          maxLength={300}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a minimal portfolio template for a designer"
          className="h-full min-w-0 flex-1 truncate bg-transparent pl-1 text-base font-medium text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground sm:pl-2"
        />
        {query && !isAsking && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-150 outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </button>
        )}
        <m.button
          type="submit"
          disabled={isAsking}
          aria-label="Search"
          whileTap={{ scale: 0.95, transition: pressTransition }}
          className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-80"
        >
          {isAsking ? (
            <LoaderCircleIcon
              aria-hidden="true"
              className="size-6 animate-spin motion-reduce:animate-none"
            />
          ) : (
            <ArrowRightIcon aria-hidden="true" className="size-6" />
          )}
        </m.button>
      </form>

      <p aria-live="polite" className="text-sm font-medium">
        {isAsking && (
          <span className="mt-3 block text-foreground">
            Finding products for you…
          </span>
        )}
        {error && !isAsking && (
          <span className="mt-3 block text-foreground">
            {error}{" "}
            <button
              type="button"
              onClick={() => search(query)}
              className="rounded-sm font-semibold text-primary underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-current"
            >
              Try again
            </button>
          </span>
        )}
      </p>

      <ul className="mt-4 flex flex-wrap gap-2.5 sm:gap-3">
        {suggestions.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button
              type="button"
              disabled={isAsking}
              onClick={() => searchFor(label)}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-card/80 px-3.5 py-1.5 text-sm font-medium text-foreground transition-colors duration-150 outline-none hover:border-primary hover:text-primary focus-visible:ring-2 focus-visible:ring-brand-turquoise disabled:opacity-70 sm:text-base"
            >
              <Icon aria-hidden="true" className="size-5 text-primary" />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
