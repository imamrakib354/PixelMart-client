"use client"

import { useState } from "react"
import { m } from "motion/react"

import { DashboardNavbar } from "./dashboard-navbar"
import type { DashboardRole } from "./dashboard-navigation"
import { DashboardSidebar } from "./dashboard-sidebar"
import { MotionProvider } from "@/components/shared/motion-provider"
import type { NavUser } from "@/components/shared/user-menu"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { duration, ease } from "@/lib/motion"

const EXPANDED = 280
const COLLAPSED = 88

/**
 * Shared frame for every role's dashboard: tinted page, floating sidebar (collapsible on
 * desktop, drawer on mobile), floating top bar and an empty content area for the page.
 */
export function DashboardShell({
  role,
  user,
  cartCount = 0,
  children,
}: {
  role: DashboardRole
  user: NavUser
  /** Shown next to My Cart (buyers only). */
  cartCount?: number
  children: React.ReactNode
}) {
  const [collapsed, setCollapsed] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)

  return (
    <MotionProvider>
      <div className="min-h-dvh bg-surface text-foreground">
        <a
          href="#dashboard-content"
          className="sr-only rounded-lg bg-card px-4 py-2 font-semibold text-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50"
        >
          Skip to content
        </a>

        <div className="flex items-start gap-4 p-3 sm:p-4 lg:gap-5">
          {/* Desktop sidebar: stays full height while the page scrolls; width animates on collapse. */}
          <m.aside
            initial={false}
            animate={{ width: collapsed ? COLLAPSED : EXPANDED }}
            transition={{ duration: duration.enter, ease }}
            className="sticky top-3 hidden h-[calc(100dvh-1.5rem)] shrink-0 overflow-hidden sm:top-4 sm:h-[calc(100dvh-2rem)] lg:block"
          >
            <DashboardSidebar
              role={role}
              user={user}
              cartCount={cartCount}
              collapsed={collapsed}
            />
          </m.aside>

          <div className="flex min-h-[calc(100dvh-1.5rem)] min-w-0 flex-1 flex-col gap-4 sm:min-h-[calc(100dvh-2rem)]">
            <DashboardNavbar
              role={role}
              user={user}
              sidebarCollapsed={collapsed}
              onToggleSidebar={() => setCollapsed((value) => !value)}
              onOpenDrawer={() => setDrawerOpen(true)}
            />
            <main
              id="dashboard-content"
              tabIndex={-1}
              className="min-w-0 flex-1 outline-none"
            >
              {children}
            </main>
          </div>
        </div>

        {/* Mobile drawer with the same sidebar content. */}
        <Sheet open={drawerOpen} onOpenChange={setDrawerOpen}>
          <SheetContent
            side="left"
            showCloseButton={false}
            className="w-[min(86vw,320px)] gap-0 border-border bg-sidebar p-0 text-foreground data-[side=left]:sm:max-w-[320px]"
          >
            <SheetHeader className="sr-only">
              <SheetTitle>Dashboard menu</SheetTitle>
              <SheetDescription>
                Dashboard navigation and account actions.
              </SheetDescription>
            </SheetHeader>
            <DashboardSidebar
              role={role}
              user={user}
              cartCount={cartCount}
              variant="drawer"
              onNavigate={() => setDrawerOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </div>
    </MotionProvider>
  )
}
