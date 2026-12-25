"use client"

import { useRouter } from "next/navigation"
import Link from "next/link"
import { ChevronDownIcon } from "lucide-react"
import { toast } from "react-toastify"

import {
  PixelCart,
  PixelOverview,
  PixelSignOut,
  PixelUser,
} from "@/components/icons/pixel-icons"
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
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"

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
      <AvatarFallback className="bg-primary text-base font-bold text-primary-foreground dark:bg-accent-hover dark:text-accent-foreground">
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
      icon: PixelOverview,
    },
  ]
  if (role === "buyer") {
    links.push({
      href: "/dashboard/buyer/cart",
      label: "My Cart",
      icon: PixelCart,
    })
  }
  links.push({
    href: `/dashboard/${role}/profile`,
    label: "My Profile",
    icon: PixelUser,
  })
  return links
}

const menuItemClass =
  "h-11 gap-3 rounded-lg px-3 text-[15px] font-medium text-foreground focus:bg-accent focus:text-foreground [&_svg:not([class*='size-'])]:size-5"

/** Role pill, e.g. "Buyer". */
export function RoleBadge({ role }: { role: string }) {
  return (
    <span className="shrink-0 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground capitalize">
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
          "group/trigger inline-flex h-12 max-w-[240px] items-center gap-2.5 rounded-xl border border-border bg-card py-1 pr-3 pl-1.5 text-foreground transition-colors duration-150 hover:bg-accent data-[popup-open]:bg-accent",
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
        className="w-[280px] rounded-xl border border-border bg-popover p-2 text-foreground shadow-popover ring-0"
      >
        <div className="flex items-center gap-3 px-2 py-2.5">
          <UserAvatar user={user} className="size-11" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[15px] font-bold">{user.name}</p>
            <p className="truncate text-[13px] text-muted-foreground">
              {user.email}
            </p>
          </div>
          {user.role && <RoleBadge role={user.role} />}
        </div>
        <DropdownMenuSeparator className="my-1 bg-border" />
        {getAccountLinks(user.role).map(({ href, label, icon: Icon }) => (
          <DropdownMenuItem
            key={href}
            render={<Link href={href} />}
            className={menuItemClass}
          >
            <Icon aria-hidden="true" className="pixel-bright" />
            {label}
          </DropdownMenuItem>
        ))}
        <DropdownMenuSeparator className="my-1 bg-border" />
        <DropdownMenuItem
          variant="destructive"
          onClick={signOut}
          className={cn(
            menuItemClass,
            "text-destructive focus:bg-destructive/10 focus:text-destructive"
          )}
        >
          <PixelSignOut aria-hidden="true" />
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
          <p className="truncate text-[15px] font-semibold text-foreground">
            {user.name}
          </p>
          <p className="truncate text-sm text-muted-foreground">{user.email}</p>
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
              "flex h-12 items-center gap-3 rounded-lg px-3 text-[15px] font-semibold text-foreground transition-colors duration-150 hover:bg-accent",
              focusRing
            )}
          >
            <Icon aria-hidden="true" className="size-5 pixel-bright" />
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
          "inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg border-[1.5px] border-destructive/40 bg-card px-6 text-[15px] font-semibold text-destructive transition-colors duration-150 hover:bg-destructive/10",
          focusRing
        )}
      >
        <PixelSignOut aria-hidden="true" className="size-5" />
        Sign Out
      </button>
    </div>
  )
}
