"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import {
  BanIcon,
  CalendarDaysIcon,
  CircleCheckIcon,
  UserRoundIcon,
} from "lucide-react"

import { AdminAvatar } from "../../_components/admin-avatar"
import { cardClass } from "../../../_components/dashboard-styles"
import { ConfirmDialog } from "../../../_components/confirm-dialog"
import { StatusPill } from "../../../_components/status-pill"
import { NativeSelect } from "@/components/ui/native-select"
import { changeUserRole, updateUserStatus } from "@/lib/actions/admin"
import { formatDate } from "@/lib/format"
import type { AdminUser, UserRole } from "@/lib/types/adminTypes"

const roleLabels = { buyer: "Buyer", seller: "Seller", admin: "Admin" }

// The change waiting for confirmation: a new role, or block / unblock.
type PendingChange = { type: "role"; role: UserRole } | { type: "status" }

/** Details of the selected user with Change role and Block / Unblock. */
export function UserDetailsPanel({ user }: { user: AdminUser | null }) {
  const router = useRouter()
  const [pending, setPending] = useState<PendingChange | null>(null)
  const [busy, setBusy] = useState(false)

  if (!user) {
    return (
      <aside
        aria-label="User details"
        className={`${cardClass} flex flex-col p-5 sm:p-6`}
      >
        <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
          User details
        </h2>
        <p className="mt-4 border-t border-brand-border pt-5 text-brand-steel">
          No user selected.
        </p>
      </aside>
    )
  }

  async function handleConfirm() {
    if (!user || !pending) return
    setBusy(true)
    try {
      const result =
        pending.type === "role"
          ? await changeUserRole(user.id, pending.role)
          : await updateUserStatus(user.id, !user.banned)

      if (result.error !== undefined) {
        toast.error(result.error)
      } else {
        toast.success(result.message)
        router.refresh()
      }
    } finally {
      setBusy(false)
      setPending(null)
    }
  }

  const dialog =
    pending?.type === "role"
      ? {
          title: "Change role?",
          description: `${user.name} will become ${pending.role === "admin" ? "an" : "a"} ${pending.role}.`,
          confirmLabel: "Change role",
          danger: false,
        }
      : user.banned
        ? {
            title: "Unblock this account?",
            description: `${user.name} will be able to sign in again.`,
            confirmLabel: "Unblock",
            danger: false,
          }
        : {
            title: "Block this account?",
            description: `${user.name} will be signed out everywhere and cannot sign in or use the site until unblocked.`,
            confirmLabel: "Block account",
            danger: true,
          }

  return (
    <aside
      aria-label="User details"
      className={`${cardClass} flex flex-col p-5 sm:p-6`}
    >
      <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
        User details
      </h2>

      <div className="mt-4 flex items-center gap-4 border-t border-brand-border pt-5">
        <AdminAvatar
          name={user.name}
          image={user.image}
          className="size-16 text-2xl"
        />
        <div className="min-w-0 flex-1">
          <p className="font-display text-xl font-extrabold text-brand-midnight">
            {user.name}
          </p>
          <p className="truncate text-base text-brand-steel">{user.email}</p>
        </div>
        <StatusPill tone={user.banned ? "red" : "green"}>
          {user.banned ? "Blocked" : "Active"}
        </StatusPill>
      </div>

      <dl className="mt-5 space-y-3 text-base text-brand-midnight">
        <div className="flex items-center gap-3">
          <UserRoundIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          <dt className="flex-1">Role</dt>
          <dd className="font-bold">{roleLabels[user.role]}</dd>
        </div>
        <div className="flex items-center gap-3">
          <CalendarDaysIcon
            aria-hidden="true"
            className="size-5 text-brand-steel"
          />
          <dt className="flex-1">Registered</dt>
          <dd className="font-bold">{formatDate(user.createdAt)}</dd>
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
          value={user.role}
          disabled={busy}
          onChange={(event) =>
            setPending({ type: "role", role: event.target.value as UserRole })
          }
          className="mt-3 w-full [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-brand-border [&_select]:bg-white [&_select]:pl-4 [&_select]:text-base [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"
        >
          <option value="buyer">Buyer</option>
          <option value="seller">Seller</option>
          <option value="admin">Admin</option>
        </NativeSelect>

        {user.banned ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => setPending({ type: "status" })}
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-emerald-300 bg-emerald-50/60 text-base font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 disabled:opacity-60"
          >
            <CircleCheckIcon aria-hidden="true" className="size-5" />
            Unblock account
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => setPending({ type: "status" })}
            className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-red-300 bg-red-50/60 text-base font-semibold text-red-600 transition-colors hover:bg-red-50 disabled:opacity-60"
          >
            <BanIcon aria-hidden="true" className="size-5" />
            Block account
          </button>
        )}
      </div>

      <ConfirmDialog
        open={pending !== null}
        title={dialog.title}
        description={dialog.description}
        confirmLabel={dialog.confirmLabel}
        danger={dialog.danger}
        busy={busy}
        onConfirm={handleConfirm}
        onCancel={() => setPending(null)}
      />
    </aside>
  )
}
