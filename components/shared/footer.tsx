import Link from "next/link"
import { MailIcon } from "lucide-react"

import { BrandLogo } from "@/components/shared/brand-logo"
import {
  GitHubIcon,
  LinkedInIcon,
  XLogoIcon,
} from "@/components/shared/social-icons"
import {
  footerCompanyLinks,
  footerLegalLinks,
  footerMarketplaceLinks,
  placeholderContact,
  socialLinks,
  type NavLink,
} from "@/lib/data/navigation"
import { cn } from "@/lib/utils"

const socialIcons = {
  x: XLogoIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
} as const

const focusRing =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise focus-visible:ring-offset-2 focus-visible:ring-offset-brand-midnight"

const headingClass = "font-display text-xl font-bold tracking-tight text-white"

function FooterLinkColumn({
  id,
  title,
  links,
  className,
}: {
  id: string
  title: string
  links: NavLink[]
  className?: string
}) {
  return (
    <nav aria-labelledby={id} className={className}>
      <h2 id={id} className={headingClass}>
        {title}
      </h2>
      <ul className="mt-5 flex flex-col gap-3.5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className={cn(
                "rounded-sm text-base text-white/90 transition-colors duration-150 hover:text-brand-turquoise hover:underline hover:underline-offset-4",
                focusRing
              )}
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

/** Midnight public footer: brand, marketplace/company links, contact and legal row. */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-brand-midnight text-white">
      <div className="relative">
        {/* Decorative corner shapes (aria-hidden, non-interactive). */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-24 w-56 bg-gradient-to-br from-brand-teal/10 to-brand-teal/50 [clip-path:polygon(28%_0,100%_0,100%_100%,0_0)] sm:h-28 sm:w-64"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-24 w-28 bg-gradient-to-br from-brand-teal/60 to-brand-turquoise/80 [clip-path:polygon(35%_0,100%_0,100%_100%)] sm:h-28 sm:w-32"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-24 w-24 bg-gradient-to-tr from-brand-teal/60 to-brand-teal/10 [clip-path:polygon(0_0,100%_100%,0_100%)]"
        />

        <div className="relative mx-auto grid w-full max-w-[1600px] grid-cols-2 gap-x-6 gap-y-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.4fr_0.9fr_0.9fr_1.6fr] lg:gap-x-10 lg:px-8 lg:py-16">
          <div className="col-span-2 lg:col-span-1">
            <BrandLogo variant="onDark" size="lg" />
            <p className="mt-5 max-w-sm text-base leading-relaxed text-brand-on-dark-muted">
              Discover digital assets from independent creators. Build your next
              idea with confidence.
            </p>
          </div>

          <FooterLinkColumn
            id="footer-marketplace"
            title="Marketplace"
            links={footerMarketplaceLinks}
          />
          <FooterLinkColumn
            id="footer-company"
            title="Company"
            links={footerCompanyLinks}
          />

          <div className="col-span-2 lg:col-span-1">
            <h2 className={headingClass}>Get in touch</h2>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
              <MailIcon
                aria-hidden="true"
                className="size-6 shrink-0 text-brand-turquoise"
              />
              <a
                href={`mailto:${placeholderContact.email}`}
                className={cn(
                  "rounded-sm text-base text-white/90 transition-colors duration-150 hover:text-brand-turquoise hover:underline hover:underline-offset-4",
                  focusRing
                )}
              >
                {placeholderContact.email}
              </a>
              <span className="rounded-md bg-white/10 px-2 py-0.5 text-xs text-brand-on-dark-muted">
                (placeholder)
              </span>
            </div>

            <ul
              className="mt-6 flex items-center gap-2"
              aria-label="Social media"
            >
              {socialLinks.map((social) => {
                const Icon = socialIcons[social.id]
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className={cn(
                        "inline-flex size-11 items-center justify-center rounded-lg text-white transition-colors duration-150 hover:bg-white/10 hover:text-brand-turquoise",
                        focusRing
                      )}
                    >
                      <Icon className="size-7" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-brand-turquoise/25">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-3 px-4 py-6 text-base text-white/90 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {year} PixelMart. All rights reserved.</p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap items-center gap-x-4 gap-y-2">
              {footerLegalLinks.map((link, index) => (
                <li key={link.href} className="flex items-center gap-4">
                  {index > 0 && (
                    <span aria-hidden="true" className="text-white/70">
                      |
                    </span>
                  )}
                  <Link
                    href={link.href}
                    className={cn(
                      "rounded-sm transition-colors duration-150 hover:text-brand-turquoise hover:underline hover:underline-offset-4",
                      focusRing
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  )
}
