import {
  CalendarDaysIcon,
  CheckIcon,
  ExternalLinkIcon,
  LayersIcon,
  LinkIcon,
  MailIcon,
  StoreIcon,
  XIcon,
} from "lucide-react"

import { AdminAvatar } from "../../_components/admin-avatar"
import { cardClass } from "../../_components/admin-styles"
import { StatusPill } from "../../_components/status-pill"

// Sample application for the design only.
const details = [
  { label: "Store name", value: "Form Studio", icon: StoreIcon },
  {
    label: "Description",
    value: "UI kits and templates for startups",
    icon: LayersIcon,
  },
  { label: "Contact email", value: "studio@example.com", icon: MailIcon },
  { label: "Contact phone", value: "+880 1XXX XXX XXX", icon: LinkIcon },
  {
    label: "Portfolio",
    value: "example.com",
    icon: ExternalLinkIcon,
    link: true,
  },
  { label: "Submitted", value: "16 Dec 2026", icon: CalendarDaysIcon },
]

/** Review panel for the selected application with Reject and Approve (buttons are not connected yet). */
export function ApplicationReviewPanel() {
  return (
    <aside
      aria-label="Application review"
      className={`${cardClass} flex flex-col p-5 sm:p-6`}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-display text-2xl font-extrabold text-brand-midnight">
          Application review
        </h2>
        <StatusPill tone="amber">Pending</StatusPill>
      </div>

      <div className="mt-4 flex items-center gap-4 border-t border-brand-border pt-5">
        <AdminAvatar name="Nabila Rahman" className="size-16 text-2xl" />
        <div className="min-w-0">
          <p className="font-display text-xl font-extrabold text-brand-midnight">
            Nabila Rahman
          </p>
          <p className="truncate text-base text-brand-steel">
            nabila@example.com
          </p>
        </div>
      </div>

      <dl className="mt-5 mb-6 space-y-4 text-base text-brand-midnight">
        {details.map(({ label, value, icon: Icon, link }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-brand-steel"
            />
            <dt className="w-32 shrink-0">{label}</dt>
            <dd
              className={
                link
                  ? "font-semibold text-brand-teal underline underline-offset-4"
                  : "font-medium"
              }
            >
              {value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto grid grid-cols-2 gap-3 border-t border-brand-border pt-5">
        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-red-300 bg-white text-base font-semibold text-red-600 transition-colors hover:bg-red-50"
        >
          <XIcon aria-hidden="true" className="size-5" />
          Reject
        </button>
        <button
          type="button"
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-brand-teal text-base font-semibold text-white transition-colors hover:bg-brand-teal-hover"
        >
          <CheckIcon aria-hidden="true" className="size-5" />
          Approve seller
        </button>
      </div>
    </aside>
  )
}
