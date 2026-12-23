import { DashboardPageHeader } from "../dashboard-page-header"
import { Reveal } from "@/components/shared/reveal"

/** Profile page frame: the badge on the left, everything else beside it. */
export function ProfileLayout({
  title,
  description,
  badge,
  children,
}: {
  title: string
  description: string
  badge: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div className="space-y-5">
      <DashboardPageHeader title={title} description={description} />
      <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-[336px_minmax(0,1fr)]">
        <Reveal className="min-w-0">{badge}</Reveal>
        <Reveal index={1} columns={2} className="min-w-0 space-y-5">
          {children}
        </Reveal>
      </div>
    </div>
  )
}
