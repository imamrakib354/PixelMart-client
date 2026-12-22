import type { Metadata } from "next"
import {
  PackageIcon,
  ShoppingBagIcon,
  StoreIcon,
  UsersIcon,
} from "lucide-react"

import { CategoryDonut } from "./_components/category-donut"
import { RegistrationsChart } from "./_components/registrations-chart"
import { RevenuePanel } from "./_components/revenue-panel"
import { ReviewQueue } from "./_components/review-queue"
import { DashboardPageHeader } from "../../_components/dashboard-page-header"
import { LoadError } from "../../_components/load-error"
import { AnimatedNumber } from "../../_components/overview/animated-number"
import { RangeTabs } from "../../_components/overview/range-tabs"
import { StatTile } from "../../_components/overview/stat-tile"
import { readParams, type PageSearchParams } from "../../_lib/list-params"
import { Reveal } from "@/components/shared/reveal"
import { getAdminDashboard } from "@/lib/actions/dashboard"

export const metadata: Metadata = { title: "Overview" }

/** The marketplace at a glance. ?months=3, 6 or 12 sets the period of the two monthly charts. */
export default async function AdminOverviewPage({
  searchParams,
}: {
  searchParams: PageSearchParams
}) {
  const { months } = await readParams(searchParams)
  const data = await getAdminDashboard({ months })

  if (data.error !== undefined) {
    return (
      <div className="space-y-5">
        <DashboardPageHeader
          title="Marketplace overview"
          description="Sales, people and products across PixelMart."
        />
        <LoadError message={data.error} />
      </div>
    )
  }
  const { stats } = data

  return (
    <div className="space-y-5">
      <DashboardPageHeader
        title="Marketplace overview"
        description="Sales, people and products across PixelMart."
      >
        <RangeTabs value={data.monthCount} />
      </DashboardPageHeader>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
        <Reveal className="min-w-0">
          <RevenuePanel
            stats={stats}
            sales={data.sales}
            monthCount={data.monthCount}
          />
        </Reveal>
        <Reveal index={1} columns={2} className="min-w-0">
          <ReviewQueue pending={stats.pending} queue={data.queue} />
        </Reveal>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <Reveal columns={4} index={0}>
          <StatTile
            label="Registered users"
            icon={UsersIcon}
            tone="teal"
            href="/dashboard/admin/users"
            note={`Including ${stats.users.admins} admin${stats.users.admins === 1 ? "" : "s"}`}
          >
            <AnimatedNumber value={stats.users.total} />
          </StatTile>
        </Reveal>
        <Reveal columns={4} index={1}>
          <StatTile
            label="Buyers"
            icon={ShoppingBagIcon}
            tone="sky"
            href="/dashboard/admin/users?role=buyer"
          >
            <AnimatedNumber value={stats.users.buyers} />
          </StatTile>
        </Reveal>
        <Reveal columns={4} index={2}>
          <StatTile
            label="Sellers"
            icon={StoreIcon}
            tone="violet"
            href="/dashboard/admin/users?role=seller"
          >
            <AnimatedNumber value={stats.users.sellers} />
          </StatTile>
        </Reveal>
        <Reveal columns={4} index={3}>
          <StatTile
            label="Products"
            icon={PackageIcon}
            tone="amber"
            href="/dashboard/admin/products"
            note="In every status"
          >
            <AnimatedNumber value={stats.totalProducts} />
          </StatTile>
        </Reveal>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <Reveal className="min-w-0">
          <RegistrationsChart
            monthly={data.registrations.monthly}
            previous={data.registrations.previous}
            monthCount={data.monthCount}
          />
        </Reveal>
        <Reveal index={1} columns={2} className="min-w-0">
          <CategoryDonut categories={data.categories} />
        </Reveal>
      </div>
    </div>
  )
}
