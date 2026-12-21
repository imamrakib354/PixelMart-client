"use server"

import { apiFetch } from "@/lib/helpers/api-fetch"
import type { ActionResult } from "@/lib/types/productTypes"
import type {
  AdminActionResult,
  AdminSellersQuery,
  AdminSellersResult,
  AdminUsersQuery,
  AdminUsersResult,
  ApplicationStatus,
  UserRole,
} from "@/lib/types/adminTypes"

const NETWORK_ERROR = "Could not reach the server. Please try again."

/** Builds "?a=1&b=2" from the values that are set (URLSearchParams encodes them). */
function toQueryString(query: Record<string, string | undefined>) {
  const params = new URLSearchParams()
  for (const [name, value] of Object.entries(query)) {
    if (value) params.set(name, value)
  }
  const text = params.toString()
  return text ? `?${text}` : ""
}

/** Sends a PATCH to an admin route and returns its message or error. */
async function sendAdminChange(
  path: string,
  body: object,
  fallback: string
): Promise<AdminActionResult> {
  try {
    const response = await apiFetch(path, {
      method: "PATCH",
      body: JSON.stringify(body),
    })
    const data = await response.json().catch(() => null)
    if (!response.ok) return { error: data?.message ?? fallback }
    return { message: data?.message ?? "Saved." }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Loads one page of users for User Management (GET /admin/users). */
export async function getAllUsers(
  query: AdminUsersQuery
): Promise<ActionResult<AdminUsersResult>> {
  try {
    const response = await apiFetch(`/admin/users${toQueryString(query)}`)
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.users) {
      return { error: data?.message ?? "Could not load users." }
    }
    return data
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Changes a user's role (PATCH /admin/users/:id/role). */
export async function changeUserRole(id: string, role: UserRole) {
  return sendAdminChange(
    `/admin/users/${encodeURIComponent(id)}/role`,
    { role },
    "Could not change the role."
  )
}

/** Blocks (banned = true) or unblocks a user (PATCH /admin/users/:id/status). */
export async function updateUserStatus(id: string, banned: boolean) {
  return sendAdminChange(
    `/admin/users/${encodeURIComponent(id)}/status`,
    { banned },
    "Could not update the account status."
  )
}

/** Loads one page of seller applications for a status tab (GET /admin/sellers). */
export async function getSellerApplications(
  query: AdminSellersQuery
): Promise<ActionResult<AdminSellersResult>> {
  try {
    const response = await apiFetch(`/admin/sellers${toQueryString(query)}`)
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.applications) {
      return { error: data?.message ?? "Could not load seller applications." }
    }
    return data
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Approves or rejects a seller application (PATCH /admin/sellers/:id/status). */
export async function updateSellerApplicationStatus(
  id: string,
  status: Exclude<ApplicationStatus, "pending">,
  rejectionReason?: string
) {
  return sendAdminChange(
    `/admin/sellers/${encodeURIComponent(id)}/status`,
    { status, rejectionReason },
    "Could not update the application."
  )
}
