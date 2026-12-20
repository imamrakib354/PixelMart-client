import {
  CoinsIcon,
  CreditCardIcon,
  FileUserIcon,
  HouseIcon,
  PackageIcon,
  SquarePlusIcon,
  ShoppingCartIcon,
  StarIcon,
  UserRoundIcon,
  UsersIcon,
  ChartNoAxesColumnIcon,
  type LucideIcon,
} from "lucide-react"

export type DashboardRole = "buyer" | "seller" | "admin"

export type DashboardNavItem = {
  label: string
  href: string
  icon: LucideIcon
}

type DashboardNavigation = {
  /** Shown in the profile card and top bar (also the base route segment). */
  roleLabel: string
  basePath: string
  items: DashboardNavItem[]
}

/** Typed sidebar navigation for each role. The base path is also the Overview link. */
export const dashboardNavigation: Record<DashboardRole, DashboardNavigation> = {
  buyer: {
    roleLabel: "Buyer",
    basePath: "/dashboard/buyer",
    items: [
      { label: "Overview", href: "/dashboard/buyer", icon: HouseIcon },
      {
        label: "My Purchases",
        href: "/dashboard/buyer/purchases",
        icon: ShoppingCartIcon,
      },
      { label: "My Reviews", href: "/dashboard/buyer/reviews", icon: StarIcon },
      {
        label: "My Profile",
        href: "/dashboard/buyer/profile",
        icon: UserRoundIcon,
      },
    ],
  },
  seller: {
    roleLabel: "Seller",
    basePath: "/dashboard/seller",
    items: [
      { label: "Overview", href: "/dashboard/seller", icon: HouseIcon },
      {
        label: "Add Product",
        href: "/dashboard/seller/products/add",
        icon: SquarePlusIcon,
      },
      {
        label: "My Products",
        href: "/dashboard/seller/products",
        icon: PackageIcon,
      },
      {
        label: "Sales",
        href: "/dashboard/seller/sales",
        icon: ChartNoAxesColumnIcon,
      },
      {
        label: "Earnings",
        href: "/dashboard/seller/earnings",
        icon: CoinsIcon,
      },
      { label: "Reviews", href: "/dashboard/seller/reviews", icon: StarIcon },
      {
        label: "Seller Profile",
        href: "/dashboard/seller/profile",
        icon: UserRoundIcon,
      },
    ],
  },
  admin: {
    roleLabel: "Admin",
    basePath: "/dashboard/admin",
    items: [
      { label: "Overview", href: "/dashboard/admin", icon: HouseIcon },
      {
        label: "User Management",
        href: "/dashboard/admin/users",
        icon: UsersIcon,
      },
      {
        label: "Seller Applications",
        href: "/dashboard/admin/sellers",
        icon: FileUserIcon,
      },
      {
        label: "Product Management",
        href: "/dashboard/admin/products",
        icon: PackageIcon,
      },
      {
        label: "Order Management",
        href: "/dashboard/admin/orders",
        icon: ShoppingCartIcon,
      },
      {
        label: "Payment Management",
        href: "/dashboard/admin/payments",
        icon: CreditCardIcon,
      },
      {
        label: "Review Management",
        href: "/dashboard/admin/reviews",
        icon: StarIcon,
      },
      {
        label: "My Profile",
        href: "/dashboard/admin/profile",
        icon: UserRoundIcon,
      },
    ],
  },
}

export function isDashboardRole(value: unknown): value is DashboardRole {
  return value === "buyer" || value === "seller" || value === "admin"
}

/**
 * The nav item for the current path: the most specific match, so "/products/add" does not also
 * highlight "/products". Overview matches only its own path.
 */
export function findActiveItem(role: DashboardRole, pathname: string) {
  const { basePath, items } = dashboardNavigation[role]
  let best: DashboardNavItem | undefined
  for (const item of items) {
    const matches =
      pathname === item.href ||
      (item.href !== basePath && pathname.startsWith(`${item.href}/`))
    if (matches && (!best || item.href.length > best.href.length)) best = item
  }
  return best
}
