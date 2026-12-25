import type { Metadata } from "next"

import { DashboardShell } from "../_components/dashboard-shell"
import { requireRole } from "../_lib/require-role"
import { getCartIds } from "@/lib/actions/cart"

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
  const cartIds = await getCartIds()

  return (
    <DashboardShell
      role="buyer"
      cartCount={cartIds.length}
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
