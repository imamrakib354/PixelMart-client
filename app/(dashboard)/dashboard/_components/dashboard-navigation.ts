import type { PixelIcon } from "@/components/icons/pixel-icon"
import {
  PixelAddProduct,
  PixelApplication,
  PixelBag,
  PixelCard,
  PixelCart,
  PixelEarnings,
  PixelOverview,
  PixelProduct,
  PixelReview,
  PixelSales,
  PixelUser,
  PixelUsers,
} from "@/components/icons/pixel-icons"

export type DashboardRole = "buyer" | "seller" | "admin"

export type DashboardNavItem = {
  label: string
  href: string
  icon: PixelIcon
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
      { label: "Overview", href: "/dashboard/buyer", icon: PixelOverview },
      {
        label: "My Purchases",
        href: "/dashboard/buyer/purchases",
        icon: PixelBag,
      },
      { label: "My Cart", href: "/dashboard/buyer/cart", icon: PixelCart },
      {
        label: "My Reviews",
        href: "/dashboard/buyer/reviews",
        icon: PixelReview,
      },
      {
        label: "My Profile",
        href: "/dashboard/buyer/profile",
        icon: PixelUser,
      },
    ],
  },
  seller: {
    roleLabel: "Seller",
    basePath: "/dashboard/seller",
    items: [
      { label: "Overview", href: "/dashboard/seller", icon: PixelOverview },
      {
        label: "Add Product",
        href: "/dashboard/seller/products/add",
        icon: PixelAddProduct,
      },
      {
        label: "My Products",
        href: "/dashboard/seller/products",
        icon: PixelProduct,
      },
      {
        label: "Sales",
        href: "/dashboard/seller/sales",
        icon: PixelSales,
      },
      {
        label: "Earnings",
        href: "/dashboard/seller/earnings",
        icon: PixelEarnings,
      },
      {
        label: "Reviews",
        href: "/dashboard/seller/reviews",
        icon: PixelReview,
      },
      {
        label: "Seller Profile",
        href: "/dashboard/seller/profile",
        icon: PixelUser,
      },
    ],
  },
  admin: {
    roleLabel: "Admin",
    basePath: "/dashboard/admin",
    items: [
      { label: "Overview", href: "/dashboard/admin", icon: PixelOverview },
      {
        label: "User Management",
        href: "/dashboard/admin/users",
        icon: PixelUsers,
      },
      {
        label: "Seller Applications",
        href: "/dashboard/admin/sellers",
        icon: PixelApplication,
      },
      {
        label: "Product Management",
        href: "/dashboard/admin/products",
        icon: PixelProduct,
      },
      {
        label: "Order Management",
        href: "/dashboard/admin/orders",
        icon: PixelBag,
      },
      {
        label: "Payment Management",
        href: "/dashboard/admin/payments",
        icon: PixelCard,
      },
      {
        label: "Review Management",
        href: "/dashboard/admin/reviews",
        icon: PixelReview,
      },
      {
        label: "My Profile",
        href: "/dashboard/admin/profile",
        icon: PixelUser,
      },
    ],
  },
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
