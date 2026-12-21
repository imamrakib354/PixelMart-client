import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

const buttonClass =
  "inline-flex size-10 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-midnight"

/** Footer of a table card: result summary and page buttons (not connected yet). */
export function AdminPagination({ summary }: { summary: string }) {
  return (
    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-brand-border px-4 py-4">
      <p className="text-[15px] text-brand-steel">{summary}</p>
      <nav aria-label="Pagination" className="flex items-center gap-2">
        <button
          type="button"
          aria-label="Previous page"
          className={buttonClass}
        >
          <ChevronLeftIcon aria-hidden="true" className="size-5" />
        </button>
        <span
          aria-current="page"
          className="inline-flex size-10 items-center justify-center rounded-lg bg-brand-teal font-semibold text-white"
        >
          3
        </span>
        <button type="button" aria-label="Next page" className={buttonClass}>
          <ChevronRightIcon aria-hidden="true" className="size-5" />
        </button>
      </nav>
    </div>
  )
}
