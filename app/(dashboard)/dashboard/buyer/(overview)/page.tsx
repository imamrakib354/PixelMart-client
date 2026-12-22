import type { Metadata } from "next"

import { DownloadShelf } from "./_components/download-shelf"
import { LibraryHero } from "./_components/library-hero"
import { ReadyToReview } from "./_components/ready-to-review"
import { RecentPurchases } from "./_components/recent-purchases"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { requireRole } from "../../_lib/require-role"
import { Reveal } from "@/components/shared/reveal"
import { getBuyerDashboard } from "@/lib/actions/dashboard"
import { formatDate, formatFileSize, timeAgo } from "@/lib/format"
import type { LibraryProduct } from "@/lib/types/dashboardTypes"

export const metadata: Metadata = { title: "Overview" }

/** What a product card in the shelf shows. The texts are made here, on the server. */
function shelfItem(product: LibraryProduct) {
  return {
    id: product.id,
    name: product.name,
    thumbnailUrl: product.thumbnailUrl,
    fileType: product.fileType,
    size: formatFileSize(product.fileSize),
    note: product.lastAccessedAt
      ? `Downloaded ${timeAgo(product.lastAccessedAt)}`
      : `Bought ${formatDate(product.purchasedAt)}`,
  }
}

/** The buyer's digital library: downloads, purchases and products to review. */
export default async function BuyerOverviewPage() {
  const [user, data] = await Promise.all([
    requireRole("buyer"),
    getBuyerDashboard(),
  ])

  if (data.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageHeader
          title="My library"
          description="Everything you bought, ready to download."
        />
        <LoadError message={data.error} />
      </div>
    )
  }

  const covers = data.recentPurchases
    .flatMap((purchase) => purchase.items)
    .slice(0, 3)

  return (
    <div className="space-y-6">
      <Reveal>
        <LibraryHero
          name={user.name}
          stats={data.stats}
          covers={covers}
        />
      </Reveal>
      <Reveal>
        <DownloadShelf
          recent={data.recentDownloads.map(shelfItem)}
          waiting={data.notDownloaded.map(shelfItem)}
        />
      </Reveal>
      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <Reveal className="min-w-0">
          <RecentPurchases purchases={data.recentPurchases} />
        </Reveal>
        <Reveal index={1} columns={2} className="min-w-0">
          <ReadyToReview
            products={data.awaitingReview.products}
            total={data.awaitingReview.total}
          />
        </Reveal>
      </div>
    </div>
  )
}
