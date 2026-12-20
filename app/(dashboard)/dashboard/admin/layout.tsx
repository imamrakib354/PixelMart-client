import type { Metadata } from "next"

import { DashboardShell } from "../_components/dashboard-shell"
import { requireRole } from "../_lib/require-role"

export const metadata: Metadata = {
  title: { default: "Admin Dashboard", template: "%s | Admin Dashboard" },
  robots: { index: false },
}

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await requireRole("admin")

  return (
    <DashboardShell
      role="admin"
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
