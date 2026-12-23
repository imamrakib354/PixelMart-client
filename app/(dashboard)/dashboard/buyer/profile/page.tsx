import type { Metadata } from "next"
import { CoinsIcon, PackageIcon, StarIcon } from "lucide-react"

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
import { getBuyerDashboard } from "@/lib/actions/dashboard"
import { getMyProfile } from "@/lib/actions/profile"
import { formatBdt, formatCount, formatDate } from "@/lib/format"

export const metadata: Metadata = { title: "My Profile" }

export default async function BuyerProfilePage() {
  const [user, profile, data] = await Promise.all([
    requireRole("buyer"),
    getMyProfile(),
    getBuyerDashboard(),
  ])

  return (
    <ProfileLayout
      title="My profile"
      description="Your account and what you have collected so far."
      badge={
        <ProfileBadge role="buyer" user={user} title={user.name}>
          {profile.error === undefined && (
            <UpdateProfileDialog role="buyer" user={user} profile={profile} />
          )}
        </ProfileBadge>
      }
    >
      {data.error === undefined && (
        <StatStrip
          className="md:grid-cols-3"
          stats={[
            {
              label: "Purchases",
              value: formatCount(data.stats.purchases),
              icon: PackageIcon,
              tone: "teal",
            },
            {
              label: "Total spent",
              value: formatBdt(data.stats.spentPaisa),
              icon: CoinsIcon,
              tone: "violet",
            },
            {
              label: "Reviews",
              value: formatCount(data.stats.publishedReviews),
              icon: StarIcon,
              tone: "orange",
            },
          ]}
        />
      )}

      {profile.error !== undefined ? (
        <LoadError message={profile.error} />
      ) : (
        <ProfileDetails
          title="Personal details"
          details={[
            { label: "Phone", value: profile.phone },
            { label: "Bio", value: profile.bio },
          ]}
        />
      )}

      {data.error !== undefined ? (
        <LoadError message={data.error} />
      ) : (
        <ProfilePanel
          title="Latest purchases"
          link={{ label: "My purchases", href: "/dashboard/buyer/purchases" }}
        >
          <PanelProducts
            emptyText="No purchases yet. Paid orders appear here."
            products={data.recentPurchases
              .flatMap((purchase) =>
                purchase.items.map((item) => ({
                  id: item.productId,
                  name: item.name,
                  thumbnailUrl: item.thumbnailUrl,
                  note: `Bought ${formatDate(purchase.paidAt)}`,
                }))
              )
              .slice(0, 6)}
          />
        </ProfilePanel>
      )}
    </ProfileLayout>
  )
}
