import type { Metadata } from "next"

import { DashboardShell } from "../_components/dashboard-shell"
import { requireRole } from "../_lib/require-role"

export const metadata: Metadata = {
  title: { default: "Seller Dashboard", template: "%s | Seller Dashboard" },
  robots: { index: false },
}

export default async function SellerDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireRole("seller")

  return (
    <DashboardShell
      role="seller"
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
