import type { Metadata } from "next"

import { ManagedAreas } from "./_components/managed-areas"
import { LoadError } from "../../_components/load-error"
import { ProfileBadge } from "../../_components/profile/profile-badge"
import { ProfileDetails } from "../../_components/profile/profile-details"
import { ProfileLayout } from "../../_components/profile/profile-layout"
import { UpdateProfileDialog } from "../../_components/profile/update-profile-dialog"
import { requireRole } from "../../_lib/require-role"
import { getAdminDashboard } from "@/lib/actions/dashboard"
import { getMyProfile } from "@/lib/actions/profile"
import { getAdminReviews } from "@/lib/actions/reviews"

export const metadata: Metadata = { title: "My Profile" }

export default async function AdminProfilePage() {
  const [user, profile, data, reviews] = await Promise.all([
    requireRole("admin"),
    getMyProfile(),
    getAdminDashboard({}),
    getAdminReviews({}),
  ])

  return (
    <ProfileLayout
      title="My profile"
      description="Your staff details and what this account manages."
      badge={
        <ProfileBadge role="admin" user={user} title={user.name}>
          {profile.error === undefined && (
            <UpdateProfileDialog role="admin" user={user} profile={profile} />
          )}
        </ProfileBadge>
      }
    >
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
        <ManagedAreas
          stats={data.stats}
          publishedReviews={
            reviews.error === undefined ? reviews.counts.published : null
          }
        />
      )}
    </ProfileLayout>
  )
}
