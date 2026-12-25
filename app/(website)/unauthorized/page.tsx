import type { Metadata } from "next"
import { headers } from "next/headers"
import Link from "next/link"
import { ShieldAlertIcon } from "lucide-react"

import {
  primaryButton,
  secondaryButton,
  StatusPage,
} from "@/components/shared/status-page"
import { auth } from "@/lib/auth"

export const metadata: Metadata = {
  title: "Access denied",
  robots: { index: false },
}

/** Where the dashboards send a signed-in user who has a different role. */
export default async function UnauthorizedPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const role = session?.user.role

  return (
    <StatusPage
      icon={ShieldAlertIcon}
      label="Error 403"
      title="Access denied"
      description={
        role
          ? `Your ${role} account does not have permission to view this page.`
          : "Please sign in with an account that can view this page."
      }
    >
      <Link
        href={role ? `/dashboard/${role}` : "/login"}
        className={primaryButton}
      >
        {role ? "Go to my dashboard" : "Login"}
      </Link>
      <Link href="/" className={secondaryButton}>
        Back to home
      </Link>
    </StatusPage>
  )
}
