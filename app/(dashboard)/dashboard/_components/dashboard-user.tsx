"use client"

import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"

import { dashboardNavigation, type DashboardRole } from "./dashboard-navigation"
import {
  PixelSignOut,
  PixelStore,
  PixelUser,
} from "@/components/icons/pixel-icons"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  RoleBadge,
  UserAvatar,
  useSignOut,
  type NavUser,
} from "@/components/shared/user-menu"
import { cn } from "@/lib/utils"

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"

/** Sidebar profile card: avatar, name and role badge (avatar only when the sidebar is collapsed). */
export function DashboardProfileCard({
  user,
  role,
  collapsed = false,
}: {
  user: NavUser
  role: DashboardRole
  collapsed?: boolean
}) {
  if (collapsed) {
    return (
      <div className="flex justify-center" title={user.name}>
        <UserAvatar user={user} className="size-11" />
      </div>
    )
  }
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3">
      <UserAvatar user={user} className="size-14 text-xl" />
      <div className="min-w-0">
        <p className="truncate text-base font-bold text-foreground">
          {user.name}
        </p>
        <RoleBadge role={dashboardNavigation[role].roleLabel} />
      </div>
    </div>
  )
}

/** Top bar account control: avatar, name, role and a chevron opening a small menu. */
export function DashboardUserMenu({
  user,
  role,
}: {
  user: NavUser
  role: DashboardRole
}) {
  const signOut = useSignOut()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open account menu"
        className={cn(
          "group/trigger flex items-center gap-3 rounded-xl py-1 pr-2 pl-1 text-left transition-colors duration-150 hover:bg-accent/60 data-[popup-open]:bg-accent/60",
          focusRing
        )}
      >
        <UserAvatar user={user} className="size-10" />
        <span className="hidden min-w-0 sm:block">
          <span className="block max-w-[10rem] truncate text-[15px] leading-tight font-bold text-foreground">
            {user.name}
          </span>
          <span className="block text-sm leading-tight text-muted-foreground">
            {dashboardNavigation[role].roleLabel}
          </span>
        </span>
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-foreground transition-transform duration-200 group-data-[popup-open]/trigger:rotate-180 motion-reduce:transition-none"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-60 rounded-xl border border-border bg-popover p-2 text-foreground shadow-popover ring-0"
      >
        <div className="px-2 py-2">
          <p className="truncate text-[15px] font-bold">{user.name}</p>
          <p className="truncate text-[13px] text-muted-foreground">
            {user.email}
          </p>
        </div>
        <DropdownMenuSeparator className="my-1 bg-border" />
        <DropdownMenuItem
          render={<Link href={`/dashboard/${role}/profile`} />}
          className="h-11 gap-3 rounded-lg px-3 text-[15px] font-medium text-foreground focus:bg-accent focus:text-foreground"
        >
          <PixelUser aria-hidden="true" className="pixel-bright" />
          My Profile
        </DropdownMenuItem>
        <DropdownMenuItem
          render={<Link href="/" />}
          className="h-11 gap-3 rounded-lg px-3 text-[15px] font-medium text-foreground focus:bg-accent focus:text-foreground"
        >
          <PixelStore aria-hidden="true" className="pixel-bright" />
          Back to Marketplace
        </DropdownMenuItem>
        <DropdownMenuItem
          variant="destructive"
          onClick={signOut}
          className="h-11 gap-3 rounded-lg px-3 text-[15px] font-medium text-destructive focus:bg-destructive/10 focus:text-destructive"
        >
          <PixelSignOut aria-hidden="true" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
