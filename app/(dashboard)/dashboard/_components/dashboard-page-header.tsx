import { DashboardPageTitle } from "./dashboard-page-title"

/** Page title with a one-line description and an optional action (e.g. a button) on the right. */
export function DashboardPageHeader({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: React.ReactNode
}) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
      <div className="min-w-0 flex-1 basis-72">
        <DashboardPageTitle>{title}</DashboardPageTitle>
        <p className="mt-1.5 text-base text-muted-foreground">{description}</p>
      </div>
      {children}
    </header>
  )
}
