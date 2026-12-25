import { headers } from "next/headers"
import { redirect } from "next/navigation"

import { auth } from "@/lib/auth"

/** /dashboard has no page of its own: it opens the dashboard of the signed-in user's role. */
export default async function DashboardPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) redirect("/login?redirect=/dashboard")

  redirect(`/dashboard/${session.user.role ?? "buyer"}`)
}
