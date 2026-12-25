"use client"

import { useId, useRef } from "react"
import { useRouter } from "next/navigation"
import { m } from "motion/react"
import {
  AppWindowIcon,
  CodeXmlIcon,
  LoaderCircleIcon,
  PresentationIcon,
  SearchIcon,
  ShapesIcon,
  SmartphoneIcon,
  SparklesIcon,
} from "lucide-react"

import { useAiSearch } from "@/hooks/use-ai-search"
import { pressTransition } from "@/lib/motion"
import { cn } from "@/lib/utils"

// `kind` links an example to its piece in the artwork: hovering the example lifts that piece.
const examples = [
  {
    kind: "web",
    icon: AppWindowIcon,
    text: "A landing page for my agency under ৳2,000",
  },
  { kind: "ui", icon: SmartphoneIcon, text: "Mobile UI kit for a finance app" },
  { kind: "code", icon: CodeXmlIcon, text: "Dashboard code with charts" },
  { kind: "poster", icon: ShapesIcon, text: "Monsoon sale posters" },
  { kind: "slide", icon: PresentationIcon, text: "Pitch deck for investors" },
]

const textButton =
  "rounded-sm font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"

/**
 * The search box of the hero. "Find with AI" sends the text to the AI; "Search" is the plain
 * keyword search and opens Explore with the words in the URL (`/products?search=…`).
 */
export function HeroPrompt() {
  const router = useRouter()
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const inputId = useId()
  const { query, setQuery, error, isAsking, search, searchFor, clear } =
    useAiSearch()

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!isAsking) search(query)
  }

  function handleKeywordSearch() {
    const keyword = query.trim().slice(0, 100)
    if (keyword) router.push(`/products?search=${encodeURIComponent(keyword)}`)
    else inputRef.current?.focus()
  }

  // Enter searches; Shift + Enter starts a new line.
  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key !== "Enter" || event.shiftKey) return
    if (event.nativeEvent.isComposing) return
    event.preventDefault()
    event.currentTarget.form?.requestSubmit()
  }

  function handleClear() {
    clear()
    inputRef.current?.focus()
  }

  return (
    <div>
      {/* The 2px gap around the form shows the turning gradient behind it. */}
      <div className="relative overflow-hidden rounded-[26px] bg-border p-0.5 shadow-[0_30px_60px_-28px_rgb(var(--shadow-ink)/0.45)] transition-shadow duration-300 focus-within:shadow-[0_0_0_5px_rgb(0_124_121/0.16),0_34px_64px_-26px_rgb(0_124_121/0.5)] hover:shadow-[0_34px_64px_-26px_rgb(0_124_121/0.5)] dark:shadow-[0_30px_60px_-24px_rgb(0_0_0/0.8)] dark:focus-within:shadow-[0_0_0_5px_rgb(84_225_208/0.18),0_34px_64px_-26px_rgb(0_0_0/0.8)]">
        <span
          aria-hidden="true"
          className={cn(
            "absolute top-1/2 left-1/2 -mt-[60%] -ml-[60%] aspect-square w-[120%] animate-spin bg-[conic-gradient(transparent_0_52%,var(--brand-teal)_72%,var(--brand-turquoise)_88%,transparent_100%)] motion-reduce:animate-none",
            isAsking ? "[animation-duration:1.6s]" : "[animation-duration:9s]"
          )}
        />
        <form
          role="search"
          onSubmit={handleSubmit}
          className="relative rounded-3xl bg-card p-3 sm:p-4"
        >
          <div className="flex gap-3 px-1.5 pt-1.5 sm:px-2">
            <SparklesIcon
              aria-hidden="true"
              className="mt-0.5 size-6 shrink-0 text-primary"
            />
            <label htmlFor={inputId} className="sr-only">
              Describe the product you need
            </label>
            <textarea
              ref={inputRef}
              id={inputId}
              rows={2}
              enterKeyHint="search"
              autoComplete="off"
              maxLength={300}
              readOnly={isAsking}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="A minimal portfolio template for a photographer, with a dark gallery"
              className="w-full resize-none bg-transparent text-lg leading-7 font-medium text-foreground outline-none placeholder:font-normal placeholder:text-muted-foreground sm:text-xl sm:leading-8"
            />
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 pl-1.5 sm:pl-2">
            <p aria-live="polite" className="text-sm text-muted-foreground">
              {isAsking ? (
                "Finding products for you…"
              ) : query ? (
                <button
                  type="button"
                  onClick={handleClear}
                  className={textButton}
                >
                  Clear
                </button>
              ) : (
                <span className="hidden sm:inline">Press Enter to search</span>
              )}
            </p>
            <div className="flex shrink-0 gap-2">
              <m.button
                type="button"
                disabled={isAsking}
                onClick={handleKeywordSearch}
                aria-label="Search by keyword"
                whileTap={{ scale: 0.97, transition: pressTransition }}
                className="inline-flex h-12 items-center gap-2 rounded-2xl border-[1.5px] border-primary/40 px-4 font-semibold text-primary transition-colors duration-150 outline-none hover:border-primary hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-60 sm:px-5"
              >
                <SearchIcon aria-hidden="true" className="size-5" />
                Search
              </m.button>
              <m.button
                type="submit"
                disabled={isAsking}
                whileTap={{ scale: 0.97, transition: pressTransition }}
                className="inline-flex h-12 shrink-0 items-center gap-2.5 rounded-2xl bg-primary px-5 font-semibold text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.25),0_10px_20px_-10px_rgb(0_124_121/0.9)] transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-85 sm:px-6"
              >
                {isAsking ? (
                  <LoaderCircleIcon
                    aria-hidden="true"
                    className="size-5 animate-spin motion-reduce:animate-none"
                  />
                ) : (
                  <SparklesIcon aria-hidden="true" className="size-5" />
                )}
                Find with AI
              </m.button>
            </div>
          </div>
        </form>
      </div>

      <p role="alert" className="text-sm font-medium">
        {error && !isAsking && (
          <span className="mt-3 block">
            {error}{" "}
            <button
              type="button"
              onClick={() => search(query)}
              className={textButton}
            >
              Try again
            </button>
          </span>
        )}
      </p>

      {/* One row to swipe on phones, wrapped from the `sm` size. */}
      <ul
        aria-label="Example searches"
        className="-mx-4 mt-3 flex [scrollbar-width:none] gap-2 overflow-x-auto px-4 py-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0"
      >
        {examples.map(({ kind, icon: Icon, text }) => (
          <li key={kind} className="shrink-0">
            <button
              type="button"
              data-kind={kind}
              disabled={isAsking}
              onClick={() => searchFor(text)}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-left text-sm font-medium transition-[border-color,background-color,translate] duration-150 outline-none hover:border-primary hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-60 motion-safe:hover:-translate-y-0.5"
            >
              <Icon
                aria-hidden="true"
                className="size-4 shrink-0 text-primary"
              />
              {text}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
