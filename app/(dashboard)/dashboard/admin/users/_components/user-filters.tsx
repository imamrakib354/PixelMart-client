"use client"

import type { FormEvent } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { SearchIcon } from "lucide-react"

import { NativeSelect } from "@/components/ui/native-select"

const selectClass =
  "w-full sm:w-auto [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-brand-border [&_select]:bg-white [&_select]:pl-4 [&_select]:text-base [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"

/** Search box and role / status filters. They read and write the URL query string. */
export function UserFilters() {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  // Changes one filter, keeps the others, and goes back to page 1.
  function updateFilter(name: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "all") {
      params.set(name, value)
    } else {
      params.delete(name)
    }
    params.delete("page")

    const query = params.toString()
    router.push(query ? `${pathname}?${query}` : pathname)
  }

  // Search runs when the admin presses Enter.
  function handleSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    updateFilter("search", String(formData.get("search") ?? "").trim())
  }

  return (
    // The key resets the fields to the URL values after back / forward navigation.
    <form
      key={searchParams.toString()}
      role="search"
      onSubmit={handleSearch}
      className="flex flex-col gap-3 sm:flex-row"
    >
      <label className="relative block flex-1">
        <span className="sr-only">Search users by name or email</span>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand-steel"
        />
        <input
          type="search"
          name="search"
          defaultValue={searchParams.get("search") ?? ""}
          placeholder="Search users by name or email"
          className="h-12 w-full rounded-lg border border-brand-border bg-white pr-4 pl-12 text-base text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20"
        />
      </label>
      <NativeSelect
        aria-label="Filter by role"
        defaultValue={searchParams.get("role") ?? "all"}
        onChange={(event) => updateFilter("role", event.target.value)}
        className={selectClass}
      >
        <option value="all">All roles</option>
        <option value="buyer">Buyer</option>
        <option value="seller">Seller</option>
        <option value="admin">Admin</option>
      </NativeSelect>
      <NativeSelect
        aria-label="Filter by status"
        defaultValue={searchParams.get("status") ?? "all"}
        onChange={(event) => updateFilter("status", event.target.value)}
        className={selectClass}
      >
        <option value="all">All statuses</option>
        <option value="active">Active</option>
        <option value="blocked">Blocked</option>
      </NativeSelect>
    </form>
  )
}
