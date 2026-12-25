import type { Metadata } from "next"
import Link from "next/link"

import { LoadError } from "../../_components/load-error"
import { ProfileBadge } from "../../_components/profile/profile-badge"
import { ProfileDetails } from "../../_components/profile/profile-details"
import { ProfileLayout } from "../../_components/profile/profile-layout"
import {
  PanelProducts,
  ProfilePanel,
} from "../../_components/profile/profile-panel"
import { StatStrip } from "../../_components/stat-strip"
import { UpdateProfileDialog } from "../../_components/profile/update-profile-dialog"
import { requireRole } from "../../_lib/require-role"
import {
  PixelProduct,
  PixelSales,
  PixelStar,
} from "@/components/icons/pixel-icons"
import { getSellerDashboard } from "@/lib/actions/dashboard"
import { getMyProducts } from "@/lib/actions/product"
import { getMySellerApplication } from "@/lib/actions/seller"
import { formatBdt, formatCount } from "@/lib/format"

export const metadata: Metadata = { title: "Seller Profile" }

export default async function SellerProfilePage() {
  const [user, store, data, listings] = await Promise.all([
    requireRole("seller"),
    getMySellerApplication(),
    getSellerDashboard({}),
    getMyProducts({ status: "approved" }),
  ])

  return (
    <ProfileLayout
      title="Seller profile"
      description="Your store, your contact details and your approved products."
      badge={
        <ProfileBadge
          role="seller"
          user={user}
          title={store?.storeName ?? user.name}
          storeOwner={store ? user.name : undefined}
        >
          {store && (
            <UpdateProfileDialog role="seller" user={user} store={store} />
          )}
          <Link
            href={`/sellers/${user.id}`}
            className="mt-2.5 inline-flex h-12 w-full items-center justify-center rounded-lg border border-border bg-card text-base font-semibold text-foreground transition-colors outline-none hover:border-primary hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
          >
            View public profile
          </Link>
        </ProfileBadge>
      }
    >
      {data.error === undefined && (
        <StatStrip
          className="md:grid-cols-3"
          stats={[
            {
              label: "Approved",
              value: formatCount(data.products.approved),
              icon: PixelProduct,
            },
            {
              label: "Sales",
              value: formatCount(data.performance.units),
              icon: PixelSales,
            },
            {
              label: "Rating",
              value: data.performance.rating.count
                ? data.performance.rating.average.toFixed(1)
                : "New",
              icon: PixelStar,
            },
          ]}
        />
      )}

      <ProfileDetails
        title="Store details"
        details={[
          { label: "About the store", value: store?.storeDescription },
          { label: "Contact email", value: store?.contactEmail },
          { label: "Phone", value: store?.contactPhone },
          {
            label: "Portfolio",
            value: store?.portfolioUrl,
            href: store?.portfolioUrl,
          },
        ]}
      />

      {listings.error !== undefined ? (
        <LoadError message={listings.error} />
      ) : (
        <ProfilePanel
          title="Approved listings"
          link={{ label: "My products", href: "/dashboard/seller/products" }}
        >
          <PanelProducts
            emptyText="No approved products yet. They appear here once an admin approves them."
            products={listings.products.slice(0, 6).map((product) => ({
              id: product.id,
              name: product.name,
              thumbnailUrl: product.thumbnailUrl,
              note: `${formatBdt(product.discountPricePaisa ?? product.pricePaisa)} · ${formatCount(product.totalSales)} sold`,
            }))}
          />
        </ProfilePanel>
      )}
    </ProfileLayout>
  )
}
