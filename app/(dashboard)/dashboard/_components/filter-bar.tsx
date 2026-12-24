"use client"

import { useTransition, type ChangeEvent, type FormEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { LoaderIcon } from "lucide-react"

import { monthDates } from "../_lib/list-params"
import { cn } from "@/lib/utils"

/**
 * Makes the search box and dropdowns inside it change the URL, which is what the page loads from.
 * Every change goes back to page 1. Search runs when Enter is pressed.
 */
export function FilterBar({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [isPending, startTransition] = useTransition()

  function apply(changes: Record<string, string>) {
    const params = new URLSearchParams(searchParams.toString())
    for (const [name, value] of Object.entries(changes)) {
      if (value) params.set(name, value)
      else params.delete(name)
    }
    params.delete("page")
    const query = params.toString()
    startTransition(() =>
      router.push(query ? `${pathname}?${query}` : pathname, { scroll: false })
    )
  }

  function handleChange(event: ChangeEvent<HTMLFormElement>) {
    const field = event.target as unknown as HTMLSelectElement
    if (field.tagName !== "SELECT") return
    // A month is a date range in the URL. A new year starts again at its newest month.
    if (field.name === "month") apply(monthDates(field.value))
    else if (field.name === "year")
      apply({ year: field.value, from: "", to: "" })
    else apply({ [field.name]: field.value })
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const search = new FormData(event.currentTarget).get("search")
    apply({ search: String(search ?? "").trim() })
  }

  return (
    // The key resets the fields to the URL values after back / forward navigation.
    <form
      key={searchParams.toString()}
      role="search"
      aria-busy={isPending}
      onChange={handleChange}
      onSubmit={handleSubmit}
      className={cn("flex flex-wrap items-center gap-3", className)}
    >
      {children}
      <button type="submit" className="sr-only">
        Search
      </button>
      {isPending && (
        <span
          role="status"
          className="flex items-center gap-2 text-muted-foreground"
        >
          <LoaderIcon aria-hidden="true" className="size-5 animate-spin" />
          Loading…
        </span>
      )}
    </form>
  )
}
