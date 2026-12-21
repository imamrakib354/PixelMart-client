import { headers } from "next/headers"
import { redirect } from "next/navigation"

import {
  isDashboardRole,
  type DashboardRole,
} from "../_components/dashboard-navigation"
import { auth } from "@/lib/auth"

/**
 * Server-side guard for a role's dashboard layout. Signed-out visitors go to login (and come
 * back), blocked users go to login, and signed-in users with another role are sent to their own
 * dashboard.
 * Returns the signed-in user so the layout can show real account details.
 */
export async function requireRole(role: DashboardRole) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect(`/login?redirect=/dashboard/${role}`)

  // A blocked account loses access to every dashboard.
  if (session.user.banned === true) redirect("/login")

  const userRole = session.user.role
  if (userRole !== role) {
    redirect(isDashboardRole(userRole) ? `/dashboard/${userRole}` : "/")
  }
  return session.user
}
