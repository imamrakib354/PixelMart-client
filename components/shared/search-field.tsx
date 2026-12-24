"use client"

import { useId, useRef, useState, useTransition } from "react"
import { useRouter } from "next/navigation"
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

import { getRecommendations } from "@/lib/actions/ai"
import { saveAiSearch } from "@/lib/ai-search"
import { pressTransition } from "@/lib/motion"
import { cn } from "@/lib/utils"

const suggestions = [
  { label: "Figma UI kits", icon: ShapesIcon },
  { label: "React dashboards", icon: CodeXmlIcon },
  { label: "Pitch decks", icon: PresentationIcon },
]

// `dark` is the large field on the homepage banner, `light` the one on Explore.
const variants = {
  dark: {
    form: "h-16 shadow-[0_0_0_2px_rgb(84_225_208/0.55),0_0_44px_2px_rgb(84_225_208/0.4)] sm:h-20",
    input: "text-base sm:text-xl",
    button: "size-12 sm:size-14",
    chips: "mt-7 justify-center",
    chip: "border-brand-turquoise/45 bg-white/[0.04] px-5 py-2.5 text-white hover:border-brand-turquoise hover:bg-white/10",
    icon: "text-brand-turquoise",
    status: "mt-4 text-center text-white",
    retry: "text-brand-turquoise",
  },
  light: {
    form: "h-15 border border-brand-border shadow-[0_14px_30px_-14px_rgb(16_37_53/0.25)]",
    input: "text-base",
    button: "size-11",
    chips: "mt-4",
    chip: "border-brand-border bg-white/80 px-3.5 py-1.5 text-brand-midnight hover:border-brand-teal hover:text-brand-teal",
    icon: "text-brand-teal",
    status: "mt-3 text-brand-midnight",
    retry: "text-brand-teal",
  },
} as const

/**
 * The only product search of the public site. The text goes to the AI and its suggestions open on
 * Explore (`?ai=<id>`). An empty search opens the recommended products instead.
 */
export function SearchField({
  variant,
  className,
}: {
  variant: keyof typeof variants
  className?: string
}) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const inputId = useId()
  const [query, setQuery] = useState("")
  const [error, setError] = useState("")
  const [isAsking, startAsking] = useTransition()
  const styles = variants[variant]

  function search(text: string) {
    const message = text.trim()
    setError("")
    startAsking(async () => {
      if (!message) {
        router.push("/products?for=you")
        return
      }
      const result = await getRecommendations(message).catch(() => ({
        error: "Could not reach the server. Please try again.",
      }))
      if (result.error !== undefined) {
        setError(result.error)
        return
      }
      const id = String(Date.now())
      saveAiSearch({ id, message, ...result })
      router.push(`/products?ai=${id}`)
    })
  }

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isAsking) search(query)
  }

  function handleSuggestion(label: string) {
    setQuery(label)
    search(label)
  }

  function handleClear() {
    setQuery("")
    setError("")
    inputRef.current?.focus()
  }

  return (
    <div className={className}>
      <form
        role="search"
        onSubmit={handleSubmit}
        className={cn(
          "flex items-center gap-2 rounded-full bg-white pr-2 pl-5 focus-within:outline-3 focus-within:outline-offset-2 focus-within:outline-brand-turquoise sm:pr-3 sm:pl-7",
          styles.form
        )}
      >
        <SparklesIcon
          aria-hidden="true"
          className="size-6 shrink-0 text-brand-teal"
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
          className={cn(
            "h-full min-w-0 flex-1 truncate bg-transparent pl-1 font-medium text-brand-midnight outline-none placeholder:font-normal placeholder:text-brand-steel sm:pl-2",
            styles.input
          )}
        />
        {query && !isAsking && (
          <button
            type="button"
            onClick={handleClear}
            aria-label="Clear search"
            className="inline-flex size-9 shrink-0 items-center justify-center rounded-full text-brand-steel transition-colors duration-150 outline-none hover:bg-brand-tint hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </button>
        )}
        <m.button
          type="submit"
          disabled={isAsking}
          aria-label="Search"
          whileTap={{ scale: 0.95, transition: pressTransition }}
          className={cn(
            "inline-flex shrink-0 items-center justify-center rounded-full bg-brand-teal text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:opacity-80",
            styles.button
          )}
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
          <span className={cn("block", styles.status)}>
            Finding products for you…
          </span>
        )}
        {error && !isAsking && (
          <span className={cn("block", styles.status)}>
            {error}{" "}
            <button
              type="button"
              onClick={() => search(query)}
              className={cn(
                "rounded-sm font-semibold underline underline-offset-4 outline-none focus-visible:ring-2 focus-visible:ring-current",
                styles.retry
              )}
            >
              Try again
            </button>
          </span>
        )}
      </p>

      <ul className={cn("flex flex-wrap gap-2.5 sm:gap-3", styles.chips)}>
        {suggestions.map(({ label, icon: Icon }) => (
          <li key={label}>
            <button
              type="button"
              disabled={isAsking}
              onClick={() => handleSuggestion(label)}
              className={cn(
                "inline-flex items-center gap-2.5 rounded-full border text-sm font-medium transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise disabled:opacity-70 sm:text-base",
                styles.chip
              )}
            >
              <Icon aria-hidden="true" className={cn("size-5", styles.icon)} />
              {label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
