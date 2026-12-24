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
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white"

const loginButton = cn(
  "inline-flex h-10 items-center justify-center rounded-lg border-[1.5px] border-brand-teal bg-white px-4 text-[15px] font-semibold text-brand-midnight transition-colors duration-150 hover:bg-brand-tint hover:text-brand-teal-hover active:bg-brand-tint-hover xl:px-6",
  focusRing
)

const registerButton = cn(
  "inline-flex h-10 items-center justify-center rounded-lg border-[1.5px] border-brand-teal bg-brand-teal px-4 text-[15px] font-semibold text-white transition-[background-color,border-color] duration-150 hover:border-brand-teal-hover hover:bg-brand-teal-hover active:border-brand-teal-active active:bg-brand-teal-active xl:px-6",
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
    <header className="sticky top-0 z-40 h-[76px] w-full border-b border-brand-border bg-white">
      <div className="mx-auto flex h-full w-full max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <BrandLogo className="justify-self-start" />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-10">
            {mainNavLinks.map((link) => {
              const active = isActivePath(pathname, link.href)
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative inline-flex h-10 items-center rounded-md px-0.5 text-[15px] font-semibold whitespace-nowrap text-brand-midnight transition-colors duration-150 hover:text-brand-teal-hover xl:text-[16px]",
                      "after:absolute after:inset-x-0.5 after:bottom-0 after:h-[3px] after:origin-center after:scale-x-0 after:rounded-full after:bg-brand-teal after:transition-transform after:duration-200 hover:after:scale-x-50 aria-[current=page]:after:scale-x-100 motion-reduce:after:transition-none",
                      focusRing
                    )}
                  >
                    {link.Icon && (
                      <link.Icon
                        aria-hidden="true"
                        className="mr-2 size-5 text-brand-teal"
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
              className="h-10 w-10 animate-pulse rounded-full bg-brand-tint motion-reduce:animate-none"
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
          <ThemeToggle className="size-11" />
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger
              aria-label="Open menu"
              className={cn(
                "inline-flex size-11 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-midnight transition-colors duration-150 hover:bg-brand-tint lg:hidden",
                focusRing
              )}
            >
              <MenuIcon aria-hidden="true" className="size-5" />
            </SheetTrigger>
            <SheetContent
              showCloseButton={false}
              className="gap-0 border-brand-border bg-white p-0 text-brand-midnight data-[side=right]:w-[min(88vw,360px)]"
            >
              <SheetHeader className="flex-row items-center justify-between gap-3 border-b border-brand-border p-4">
                <SheetTitle className="sr-only">PixelMart menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Site navigation links and account actions.
                </SheetDescription>
                <BrandLogo />
                <SheetClose
                  aria-label="Close menu"
                  className={cn(
                    "inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-brand-midnight transition-colors duration-150 hover:bg-brand-tint",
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
                          "flex h-12 w-full items-center rounded-lg border-l-[3px] border-transparent px-4 text-[16px] font-semibold text-brand-midnight transition-colors duration-150 hover:bg-brand-tint hover:text-brand-teal-hover aria-[current=page]:border-brand-teal aria-[current=page]:bg-brand-tint aria-[current=page]:text-brand-teal-hover",
                          focusRing
                        )}
                      >
                        {link.Icon && (
                          <link.Icon
                            aria-hidden="true"
                            className="mr-2.5 size-5 text-brand-teal"
                          />
                        )}
                        {link.label}
                      </SheetClose>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="flex flex-col gap-3 border-t border-brand-border p-4">
                {isPending ? (
                  <div
                    aria-hidden="true"
                    className="h-12 animate-pulse rounded-lg bg-brand-tint motion-reduce:animate-none"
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
