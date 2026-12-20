import type { Metadata } from "next"

import { DashboardShell } from "../_components/dashboard-shell"
import { requireRole } from "../_lib/require-role"

export const metadata: Metadata = {
  title: { default: "Buyer Dashboard", template: "%s | Buyer Dashboard" },
  robots: { index: false },
}

export default async function BuyerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireRole("buyer")

  return (
    <DashboardShell
      role="buyer"
      user={{
        name: user.name,
        email: user.email,
        image: user.image,
        role: user.role,
      }}
    >
      {children}
    </DashboardShell>
  )
}
