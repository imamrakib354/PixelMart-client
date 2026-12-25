// Public navigation data shared by the navbar, mobile drawer and footer.
import { HeadphonesIcon, type LucideIcon } from "lucide-react"

/** A single internal link. */
export type NavLink = {
  label: string
  href: string
  /** Shown before the label in the navbar and the drawer. */
  Icon?: LucideIcon
}

/** Primary links shown in the navbar and the mobile drawer. */
export const mainNavLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Explore Products", href: "/products" },
  { label: "Become a Seller", href: "/become-a-seller" },
  { label: "Help Center", href: "/help", Icon: HeadphonesIcon },
]

/** Guest authentication links (login is the outline action, register the solid one). */
export const loginLink: NavLink = { label: "Login", href: "/login" }
export const registerLink: NavLink = { label: "Register", href: "/register" }

/** Footer "Marketplace" column. */
export const footerMarketplaceLinks: NavLink[] = mainNavLinks

/** Footer "Company" column. */
export const footerCompanyLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

/** Legal links in the footer bottom row. */
export const footerLegalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
]

/** Placeholder contact details until the owner provides real ones. */
export const placeholderContact = {
  email: "support@pixelmart.test",
  phone: "+880 1XXX-XXXXXX",
  address: "Dhaka, Bangladesh",
  hours: "Sunday to Thursday, 10:00 to 18:00.",
}

/** Social profiles. URLs are placeholders (network home pages) until real ones exist. */
export const socialLinks = [
  { id: "x", label: "PixelMart on X", href: "https://x.com" },
  {
    id: "linkedin",
    label: "PixelMart on LinkedIn",
    href: "https://www.linkedin.com",
  },
  { id: "github", label: "PixelMart on GitHub", href: "https://github.com" },
] as const

/** Returns true when `pathname` is the link's route or one of its children. */
export function isActivePath(pathname: string, href: string) {
  if (href === "/") return pathname === "/"
  return pathname === href || pathname.startsWith(`${href}/`)
}
