import Link from "next/link"
import { ArrowUpRightIcon, type LucideIcon } from "lucide-react"

import {
  liftClass,
  mutedClass,
  panelClass,
  strongClass,
} from "./overview-styles"
import { cn } from "@/lib/utils"

const tones = {
  teal: "bg-brand-tint text-brand-teal dark:bg-brand-turquoise/15 dark:text-brand-turquoise",
  violet:
    "bg-violet-50 text-violet-600 dark:bg-violet-400/15 dark:text-violet-300",
  amber: "bg-amber-50 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
  sky: "bg-sky-50 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
} as const

/** A figure that opens the page it comes from. */
export function StatTile({
  label,
  icon: Icon,
  tone,
  href,
  note,
  children,
}: {
  label: string
  icon: LucideIcon
  tone: keyof typeof tones
  href: string
  note?: string
  /** The figure. */
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        panelClass,
        liftClass,
        "group flex h-full items-start gap-4 p-5"
      )}
    >
      <span
        className={cn(
          "inline-flex size-12 shrink-0 items-center justify-center rounded-xl",
          tones[tone]
        )}
      >
        <Icon aria-hidden="true" className="size-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cn("block text-[15px]", mutedClass)}>{label}</span>
        <span
          className={cn(
            "block font-display text-3xl leading-tight font-extrabold tracking-tight",
            strongClass
          )}
        >
          {children}
        </span>
        {note && (
          <span className={cn("mt-0.5 block text-sm", mutedClass)}>{note}</span>
        )}
      </span>
      <ArrowUpRightIcon
        aria-hidden="true"
        className={cn(
          "size-5 opacity-40 transition-opacity group-hover:opacity-100",
          mutedClass
        )}
      />
    </Link>
  )
}
