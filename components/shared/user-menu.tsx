"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import {
  ChevronDownIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  UserRoundIcon,
} from "lucide-react"
import { toast } from "react-toastify"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

export type NavUser = {
  name: string
  email: string
  image?: string | null
  role?: string | null
}

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white"

/** Signs out with Better Auth, shows a toast and returns to the homepage. */
export function useSignOut() {
  const router = useRouter()
  return async function signOut() {
    const { error } = await authClient.signOut()
    if (error) {
      toast.error(error.message || "Could not sign out. Please try again.")
      return
    }
    toast.success("You have been signed out.")
    router.push("/")
    router.refresh()
  }
}

/** Circular avatar: the user's photo, or the uppercase first letter of their email (also if the photo fails to load). */
export function UserAvatar({
  user,
  className,
}: {
  user: NavUser
  className?: string
}) {
  return (
    <Avatar className={cn("size-10", className)}>
      {user.image && <AvatarImage src={user.image} alt="" />}
      <AvatarFallback className="bg-brand-teal text-base font-bold text-white">
        {user.email.charAt(0).toUpperCase()}
      </AvatarFallback>
    </Avatar>
  )
}

/** Account menu links for the user's own dashboard . */
function getAccountLinks(role?: string | null) {
  if (role !== "buyer" && role !== "seller" && role !== "admin") return []
  const links = [
    {
      href: `/dashboard/${role}`,
      label: "Dashboard",
      icon: LayoutDashboardIcon,
    },
  ]
  links.push({
    href: `/dashboard/${role}/profile`,
    label: "My Profile",
    icon: UserRoundIcon,
  })
  return links
}

const menuItemClass =
  "h-11 gap-3 rounded-lg px-3 text-[15px] font-medium text-brand-midnight focus:bg-brand-tint focus:text-brand-midnight [&_svg:not([class*='size-'])]:size-5"

/** Role pill, e.g. "Buyer". */
export function RoleBadge({ role }: { role: string }) {
  return (
    <span className="shrink-0 rounded-full bg-brand-tint px-3 py-1 text-xs font-semibold text-brand-teal-hover capitalize">
      {role}
    </span>
  )
}

/** Desktop account menu: avatar + name pill opening a card with details, Dashboard, My Profile and Sign Out. */
export function UserMenu({ user }: { user: NavUser }) {
  const signOut = useSignOut()

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Open account menu"
        className={cn(
          "group/trigger inline-flex h-12 max-w-[240px] items-center gap-2.5 rounded-xl border border-brand-border bg-white py-1 pr-3 pl-1.5 text-brand-midnight transition-colors duration-150 hover:bg-brand-tint data-[popup-open]:bg-brand-tint",
          focusRing
        )}
      >
        <UserAvatar user={user} className="size-9" />
        <span className="truncate text-[15px] font-semibold">{user.name}</span>
        <ChevronDownIcon
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-200 group-data-[popup-open]/trigger:rotate-180 motion-reduce:transition-none"
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-[280px] rounded-xl border border-brand-border bg-white p-2 text-brand-midnight shadow-[0_12px_32px_rgba(15,23,42,0.12)] ring-0"
      >
        <div className="flex items-center gap-3 px-2 py-2.5">
          <UserAvatar user={user} className="size-11" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-bold">{user.name}</p>
            <p className="truncate text-[13px] text-brand-steel">
              {user.email}
            </p>
          </div>
          {user.role && <RoleBadge role={user.role} />}
        </div>
        <DropdownMenuSeparator className="my-1 bg-brand-border" />
        {getAccountLinks(user.role).map(({ href, label, icon: Icon }) => (
          <DropdownMenuItem
            key={href}
            render={<Link href={href} />}
            className={menuItemClass}
          >
            <Icon aria-hidden="true" />
            {label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="my-1 bg-brand-border" />
        <DropdownMenuItem
          variant="destructive"
          onClick={signOut}
          className={cn(
            menuItemClass,
            "text-destructive focus:bg-destructive/10 focus:text-destructive"
          )}
        >
          <LogOutIcon aria-hidden="true" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

/** Mobile drawer account block: user details and a Sign out button. */
export function MobileAccount({
  user,
  onNavigate,
}: {
  user: NavUser
  onNavigate: () => void
}) {
  const signOut = useSignOut()

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <UserAvatar user={user} className="size-11" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[15px] font-semibold text-brand-midnight">
            {user.name}
          </p>
          <p className="truncate text-sm text-brand-steel">{user.email}</p>
        </div>
        {user.role && <RoleBadge role={user.role} />}
      </div>
      <nav aria-label="Account" className="flex flex-col gap-1">
        {getAccountLinks(user.role).map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            onClick={onNavigate}
            className={cn(
              "flex h-12 items-center gap-3 rounded-lg px-3 text-[15px] font-semibold text-brand-midnight transition-colors duration-150 hover:bg-brand-tint",
              focusRing
            )}
          >
            <Icon aria-hidden="true" className="size-5" />
            {label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        onClick={async () => {
          onNavigate()
          await signOut()
        }}
        className={cn(
          "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-destructive/40 bg-white px-6 text-[15px] font-semibold text-destructive transition-colors duration-150 hover:bg-destructive/10",
          focusRing
        )}
      >
        <LogOutIcon aria-hidden="true" className="size-4" />
        Sign Out
      </button>
    </div>
  )
}
