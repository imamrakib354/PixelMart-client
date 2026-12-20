"use client"

import { MenuIcon } from "lucide-react"

import { DashboardBreadcrumb } from "./dashboard-breadcrumb"
import type { DashboardRole } from "./dashboard-navigation"
import { DashboardThemeToggle } from "./dashboard-theme-toggle"
import { DashboardUserMenu } from "./dashboard-user"
import type { NavUser } from "@/components/shared/user-menu"

const menuButtonClass =
  "size-11 shrink-0 items-center justify-center rounded-xl text-brand-midnight transition-colors duration-150 outline-none hover:bg-brand-tint/60 focus-visible:ring-2 focus-visible:ring-brand-teal"

/**
 * Floating top bar that stays visible while the page scrolls: sidebar button (collapses the
 * sidebar on desktop, opens the drawer on mobile), breadcrumb, theme toggle and account menu.
 */
export function DashboardNavbar({
  role,
  user,
  sidebarCollapsed,
  onToggleSidebar,
  onOpenDrawer,
}: {
  role: DashboardRole
  user: NavUser
  sidebarCollapsed: boolean
  onToggleSidebar: () => void
  onOpenDrawer: () => void
}) {
  return (
    <header className="sticky top-3 z-30 flex h-[72px] items-center justify-between gap-3 rounded-2xl border border-brand-border bg-white px-3 shadow-[0_8px_24px_-16px_rgb(16_37_53/0.25)] sm:top-4 sm:px-4">
      <div className="flex min-w-0 items-center gap-2 sm:gap-4">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!sidebarCollapsed}
          className={`${menuButtonClass} hidden items-center justify-center lg:inline-flex`}
        >
          <MenuIcon aria-hidden="true" className="size-6" />
        </button>
        <button
          type="button"
          onClick={onOpenDrawer}
          aria-label="Open menu"
          className={`${menuButtonClass} inline-flex items-center justify-center lg:hidden`}
        >
          <MenuIcon aria-hidden="true" className="size-6" />
        </button>
        <DashboardBreadcrumb role={role} />
      </div>

      <div className="flex shrink-0 items-center gap-1 sm:gap-4">
        <DashboardThemeToggle />
        <div
          className="hidden h-9 border-l border-brand-border sm:block"
          aria-hidden="true"
        />
        <DashboardUserMenu user={user} role={role} />
      </div>
    </header>
  )
}
