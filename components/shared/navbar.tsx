"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, XIcon } from "lucide-react"

import { BrandLogo } from "@/components/shared/brand-logo"
import { MotionLink } from "@/components/shared/motion-link"
import { ThemeToggle } from "@/components/shared/theme-toggle"
import { MobileAccount, UserMenu } from "@/components/shared/user-menu"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  isActivePath,
  loginLink,
  mainNavLinks,
  registerLink,
} from "@/lib/data/navigation"
import { authClient } from "@/lib/auth-client"
import { cn } from "@/lib/utils"

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card"

const loginButton = cn(
  "inline-flex h-10 items-center justify-center rounded-lg border-[1.5px] border-primary bg-card px-4 text-[15px] font-semibold text-foreground transition-colors duration-150 hover:bg-accent hover:text-primary-hover active:bg-accent-hover xl:px-6",
  focusRing
)

const registerButton = cn(
  "inline-flex h-10 items-center justify-center rounded-lg border-[1.5px] border-primary bg-primary px-4 text-[15px] font-semibold text-primary-foreground transition-[background-color,border-color] duration-150 hover:border-primary-hover hover:bg-primary-hover active:border-primary-active active:bg-primary-active xl:px-6",
  focusRing
)

/**
 * Sticky public navbar with a drawer below the `lg` breakpoint. Shows Login/Register for guests
 * and an account menu (avatar, name, role, sign out) once the Better Auth session is loaded.
 */
export function Navbar() {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  // `data` becomes null when there is no session or it has expired.
  const { data: session, isPending } = authClient.useSession()
  const user = session?.user ?? null

  return (
    <header className="sticky top-0 z-40 h-[76px] w-full border-b border-border bg-header dark:backdrop-blur-md">
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-x-4 lg:px-8">
        <BrandLogo className="justify-self-start max-[359px]:gap-1.5" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-3 xl:gap-10">
            {mainNavLinks.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-md px-0.5 text-[15px] font-semibold whitespace-nowrap text-foreground transition-colors duration-150 hover:text-primary-hover xl:text-[16px]",
                      "after:absolute after:inset-x-0.5 after:bottom-0 after:h-[3px] after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-200 hover:after:scale-x-50 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none",
                      focusRing
                    )}
                  >
                    {link.Icon && (
                      <link.Icon
                        aria-hidden="true"
                        className="mr-2 size-5 text-primary"
                      />
                    )}
                    {link.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 justify-self-end lg:flex">
          <ThemeToggle />
          {isPending ? (
            // Reserves the space while the session loads so the navbar does not jump.
            <div
              aria-hidden="true"
              className="h-10 w-10 animate-pulse rounded-full bg-accent motion-reduce:animate-none"
            />
          ) : user ? (
            <UserMenu user={user} />
          ) : (
            <>
              <MotionLink href={loginLink.href} className={loginButton}>
                {loginLink.label}
              </MotionLink>
              <MotionLink
                href={registerLink.href}
                pressScale={0.98}
                className={registerButton}
              >
                {registerLink.label}
              </MotionLink>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card text-foreground transition-colors duration-150 hover:bg-accent lg:hidden",
                focusRing
              )}
            >
              <MenuIcon aria-hidden="true" className="size-5" />
            </SheetTrigger>
            <SheetContent
              showCloseButton={false}
              className="gap-0 border-border bg-popover p-0 text-foreground data-[side=right]:w-[min(88vw,360px)]"
            >
              <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-border p-4">
                <SheetTitle className="sr-only">PixelMart menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation links and account actions.
                </SheetDescription>
                <BrandLogo />
                <SheetClose
                  aria-label="Close menu"
                  className={cn(
                    "inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-foreground transition-colors duration-150 hover:bg-accent",
                    focusRing
                  )}
                >
                  <XIcon aria-hidden="true" className="size-5" />
                </SheetClose>
              </SheetHeader>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto p-4">
                <ul className="flex flex-col gap-1">
                  {mainNavLinks.map((link) => (
                    <li key={link.href}>
                      <SheetClose
                        nativeButton={false}
                        render={<Link href={link.href} />}
                        role="link"
                        aria-current={
                          isActivePath(pathname, link.href) ? "page" : undefined
                        }
                        className={cn(
                          "flex h-12 w-full items-center rounded-lg border-l-[3px] border-transparent px-4 text-[16px] font-semibold text-foreground transition-colors duration-150 hover:bg-accent hover:text-primary-hover aria-[current=page]:border-primary aria-[current=page]:bg-accent aria-[current=page]:text-accent-foreground",
                          focusRing
                        )}
                      >
                        {link.Icon && (
                          <link.Icon
                            aria-hidden="true"
                            className="mr-2.5 size-5 text-primary"
                          />
                        )}
                        {link.label}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-3 border-t border-border p-4">
                {isPending ? (
                  <div
                    aria-hidden="true"
                    className="h-12 animate-pulse rounded-lg bg-accent motion-reduce:animate-none"
                  />
                ) : user ? (
                  <MobileAccount
                    user={user}
                    onNavigate={() => setIsMenuOpen(false)}
                  />
                ) : (
                  <>
                    <SheetClose
                      nativeButton={false}
                      render={<Link href={loginLink.href} />}
                      role="link"
                      className={cn(loginButton, "h-12 w-full")}
                    >
                      {loginLink.label}
                    </SheetClose>
                    <SheetClose
                      nativeButton={false}
                      render={<Link href={registerLink.href} />}
                      role="link"
                      className={cn(registerButton, "h-12 w-full")}
                    >
                      {registerLink.label}
                    </SheetClose>
                  </>
                )}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
