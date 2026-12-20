"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LogOutIcon, StoreIcon } from "lucide-react"

import {
  dashboardNavigation,
  findActiveItem,
  type DashboardRole,
} from "./dashboard-navigation"
import { DashboardProfileCard } from "./dashboard-user"
import { BrandLogo } from "@/components/shared/brand-logo"
import { useSignOut, type NavUser } from "@/components/shared/user-menu"
import { cn } from "@/lib/utils"

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white"

const rowClass =
  "flex h-12 items-center gap-3 rounded-xl px-3 text-[15px] font-semibold whitespace-nowrap transition-colors duration-150"

type DashboardSidebarProps = {
  role: DashboardRole
  user: NavUser
  /** Icons only (desktop collapsed state). */
  collapsed?: boolean
  /** `card` is the floating desktop panel, `drawer` fills the mobile sheet. */
  variant?: "card" | "drawer"
  /** Called after a link is chosen (closes the mobile drawer). */
  onNavigate?: () => void
}

/**
 * Sidebar content shared by desktop and mobile: logo, profile card, role navigation and the
 * pinned Back to Marketplace / Sign Out actions. Only the navigation list scrolls.
 */
export function DashboardSidebar({
  role,
  user,
  collapsed = false,
  variant = "card",
  onNavigate,
}: DashboardSidebarProps) {
  const pathname = usePathname()
  const signOut = useSignOut()
  const active = findActiveItem(role, pathname)
  const { items } = dashboardNavigation[role]

  return (
    <div
      className={cn(
        "flex h-full flex-col bg-white",
        variant === "card" &&
          "rounded-2xl border border-brand-border shadow-[0_8px_24px_-16px_rgb(16_37_53/0.25)]"
      )}
    >
      <div
        className={cn(
          "px-4 pt-5 pb-4",
          collapsed && "flex justify-center px-2"
        )}
      >
        {collapsed ? (
          <Link
            href="/"
            aria-label="PixelMart home"
            className={cn("rounded-md", focusRing)}
          >
            <Image
              src="/assets/pixelmart-footer-mark.svg"
              alt=""
              width={40}
              height={40}
              unoptimized
            />
          </Link>
        ) : (
          <BrandLogo />
        )}
      </div>

      <div className={cn("px-3 pb-3", collapsed && "px-2")}>
        <DashboardProfileCard user={user} role={role} collapsed={collapsed} />
      </div>

      <nav
        aria-label="Dashboard"
        className="min-h-0 flex-1 overflow-y-auto px-3 py-1"
      >
        <ul className="space-y-1">
          {items.map((item) => {
            const isActive = active?.href === item.href
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  aria-current={isActive ? "page" : undefined}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    rowClass,
                    collapsed && "justify-center px-0",
                    isActive
                      ? "bg-brand-tint text-brand-midnight"
                      : "text-brand-midnight hover:bg-brand-tint/60",
                    focusRing
                  )}
                >
                  <item.icon
                    aria-hidden="true"
                    className={cn(
                      "size-6 shrink-0",
                      isActive && "text-brand-teal"
                    )}
                  />
                  <span className={cn(collapsed && "sr-only")}>
                    {item.label}
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="space-y-1 border-t border-brand-border px-3 py-3">
        <Link
          href="/"
          onClick={onNavigate}
          title={collapsed ? "Back to Marketplace" : undefined}
          className={cn(
            rowClass,
            collapsed && "justify-center px-0",
            "text-brand-midnight hover:bg-brand-tint/60",
            focusRing
          )}
        >
          <StoreIcon aria-hidden="true" className="size-6 shrink-0" />
          <span className={cn(collapsed && "sr-only")}>
            Back to Marketplace
          </span>
        </Link>
        <button
          type="button"
          onClick={async () => {
            onNavigate?.()
            await signOut()
          }}
          title={collapsed ? "Sign Out" : undefined}
          className={cn(
            rowClass,
            "w-full",
            collapsed && "justify-center px-0",
            "text-destructive hover:bg-destructive/10",
            focusRing
          )}
        >
          <LogOutIcon aria-hidden="true" className="size-6 shrink-0" />
          <span className={cn(collapsed && "sr-only")}>Sign Out</span>
        </button>
      </div>
    </div>
  )
}
