import { BanIcon, CalendarDaysIcon, UserRoundIcon } from "lucide-react"

import { AdminAvatar } from "../../_components/admin-avatar"
import { cardClass } from "../../_components/admin-styles"
import { StatusPill } from "../../_components/status-pill"
import { NativeSelect } from "@/components/ui/native-select"

/** Details of the selected user with Change role and Block account (buttons are not connected yet). */
export function UserDetailsPanel() {
  return (
    <aside
      aria-label="User details"
      className={`${cardClass} flex flex-col p-5 sm:p-6`}
    >
      <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
        User details
      </h2>

      <div className="mt-4 flex items-center gap-4 border-t border-brand-border pt-5">
        <AdminAvatar name="Aisha Rahman" className="size-16 text-2xl" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-extrabold text-brand-midnight">
            Aisha Rahman
          </p>
          <p className="truncate text-base text-brand-steel">
            aisha@example.com
          </p>
        </div>
        <StatusPill tone="green">Active</StatusPill>
      </div>

      <dl className="mt-5 space-y-3 text-base text-brand-midnight">
        <div className="flex items-center gap-3">
          <UserRoundIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          <dt className="flex-1">Role</dt>
          <dd className="font-bold">Buyer</dd>
        </div>
        <div className="flex items-center gap-3">
          <CalendarDaysIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          <dt className="flex-1">Registered</dt>
          <dd className="font-bold">15 Dec 2026</dd>
        </div>
      </dl>

      <div className="mt-auto border-t border-brand-border pt-5">
        <label
          htmlFor="change-role"
          className="font-display text-lg font-extrabold text-brand-midnight"
        >
          Change role
        </label>
        <NativeSelect
          id="change-role"
          defaultValue="Buyer"
          className="mt-3 w-full [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-brand-border [&_select]:bg-white [&_select]:pl-4 [&_select]:text-base [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"
        >
          <option>Buyer</option>
          <option>Seller</option>
          <option>Admin</option>
        </NativeSelect>

        <button
          type="button"
          className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-red-300 bg-red-50/60 text-base font-semibold text-red-600 transition-colors hover:bg-red-50"
        >
          <BanIcon aria-hidden="true" className="size-5" />
          Block account
        </button>
      </div>
    </aside>
  )
}
