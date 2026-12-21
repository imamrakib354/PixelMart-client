import { SearchIcon } from "lucide-react"

import { NativeSelect } from "@/components/ui/native-select"

const selectClass =
  "w-full sm:w-auto [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-brand-border [&_select]:bg-white [&_select]:pl-4 [&_select]:text-base [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"

/** Search box and role / status filters (not connected yet). */
export function UserFilters() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <label className="relative block flex-1">
        <span className="sr-only">Search users by name or email</span>
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-brand-steel"
        />
        <input
          type="search"
          placeholder="Search users by name or email"
          className="h-12 w-full rounded-lg border border-brand-border bg-white pr-4 pl-12 text-base text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20"
        />
      </label>
      <NativeSelect aria-label="Filter by role" className={selectClass}>
        <option>All roles</option>
        <option>Buyer</option>
        <option>Seller</option>
        <option>Admin</option>
      </NativeSelect>
      <NativeSelect aria-label="Filter by status" className={selectClass}>
        <option>All statuses</option>
        <option>Active</option>
        <option>Blocked</option>
      </NativeSelect>
    </div>
  )
}
