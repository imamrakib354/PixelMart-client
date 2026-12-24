import type { Metadata } from "next"
import { headers } from "next/headers"

import { ApplicationStatusView } from "./_components/application-status-view"
import { SellerApplyView } from "./_components/seller-apply-view"
import { SellerApprovedView } from "./_components/seller-approved-view"
import { SellerGuestView } from "./_components/seller-guest-view"
import { getMySellerApplication } from "@/lib/actions/seller"
import { auth } from "@/lib/auth"

export const metadata: Metadata = { title: "Become a Seller" }

/**
 * One route, four states, chosen on the server from the real session and the saved application:
 * guest · buyer without application (form) · pending/rejected application · seller.
 */
export default async function BecomeASellerPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  const user = session?.user

  let content: React.ReactNode
  if (!user) {
    content = <SellerGuestView />
  } else {
    const application = await getMySellerApplication()

    // The current role decides: an approved application alone is not enough, because an admin
    // can change a seller back to buyer later.
    if (user.role === "seller") {
      content = <SellerApprovedView application={application} />
    } else if (application?.status === "approved") {
      content = (
        <p className="mx-auto max-w-[560px] px-4 py-20 text-center text-lg text-muted-foreground">
          Your seller access has been removed by an admin. Contact support if
          you think this is a mistake.
        </p>
      )
    } else if (application) {
      content = <ApplicationStatusView application={application} />
    } else if (user.role === "buyer") {
      content = <SellerApplyView email={user.email} />
    } else {
      // Admin accounts cannot apply.
      content = (
        <p className="mx-auto max-w-[560px] px-4 py-20 text-center text-lg text-muted-foreground">
          Admin accounts cannot apply to become a seller.
        </p>
      )
    }
  }

  return (
    <div className="bg-gradient-to-b from-[#eaf6f8] via-[#f3fafa] to-card dark:from-[#0c2430] dark:via-[#0a1922] dark:to-background">
      {content}
    </div>
  )
}
