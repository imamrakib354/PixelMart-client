import { cn } from "@/lib/utils"

export type ReviewTab = "published" | "removed"

/** Published and Removed tabs with the number of reviews in each. */
export function ReviewTabs({
  active,
  counts,
  onChange,
}: {
  active: ReviewTab
  counts: Record<ReviewTab, number>
  onChange: (tab: ReviewTab) => void
}) {
  const tabs: { value: ReviewTab; label: string }[] = [
    { value: "published", label: "Published" },
    { value: "removed", label: "Removed" },
  ]

  return (
    <div
      role="group"
      aria-label="Review status"
      className="inline-flex gap-1 rounded-xl border border-brand-border bg-white p-1"
    >
      {tabs.map((tab) => {
        const selected = tab.value === active
        return (
          <button
            key={tab.value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(tab.value)}
            className={cn(
              "inline-flex h-10 items-center gap-2.5 rounded-lg px-4 text-base font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
              selected
                ? "bg-brand-teal text-white"
                : "text-brand-midnight hover:bg-brand-porcelain"
            )}
          >
            {tab.label}
            <span
              className={cn(
                "rounded-full px-2 py-0.5 text-sm tabular-nums",
                selected ? "bg-white/20" : "bg-brand-tint"
              )}
            >
              {counts[tab.value]}
            </span>
          </button>
        )
      })}
    </div>
  )
}
