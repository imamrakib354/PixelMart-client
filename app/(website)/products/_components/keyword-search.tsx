"use client"

import { useRouter } from "next/navigation"
import { SearchIcon, XIcon } from "lucide-react"

import { exploreHref, hrefFromForm } from "../_lib/explore"

/**
 * Plain keyword search in product names, descriptions, tags and creator names. The words live in
 * the URL (`?search=`), so the field shows them and a new search keeps the other filters.
 */
export function KeywordSearch({
  keyword,
  params,
}: {
  keyword: string
  params: string
}) {
  const router = useRouter()

  function handleSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    router.push(hrefFromForm(params, form, ["search"]))
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="flex h-12 w-full items-center rounded-xl border border-input bg-field pr-1.5 pl-3.5 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-ring/30 hover:border-primary/50 xl:w-96"
    >
      <label htmlFor="explore-keyword" className="sr-only">
        Search products by keyword
      </label>
      <input
        id="explore-keyword"
        name="search"
        type="text"
        enterKeyHint="search"
        autoComplete="off"
        maxLength={100}
        defaultValue={keyword}
        placeholder="Search by name, tag or creator"
        className="h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground"
      />
      {keyword && (
        <button
          type="button"
          onClick={() => router.push(exploreHref(params, { search: null }))}
          aria-label="Clear keyword"
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors outline-none hover:bg-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon aria-hidden="true" className="size-4" />
        </button>
      )}
      <button
        type="submit"
        aria-label="Search by keyword"
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-primary transition-colors outline-none hover:bg-primary hover:text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <SearchIcon aria-hidden="true" className="size-5" />
      </button>
    </form>
  )
}
