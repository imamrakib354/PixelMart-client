import Link from "next/link"
import { ArrowUpRightIcon } from "lucide-react"

import {
  liftClass,
  mutedClass,
  panelClass,
  strongClass,
} from "./overview-styles"
import { iconClass } from "../dashboard-styles"
import type { PixelIcon } from "@/components/icons/pixel-icon"
import { cn } from "@/lib/utils"

/** A figure that opens the page it comes from. */
export function StatTile({
  label,
  icon: Icon,
  href,
  note,
  children,
}: {
  label: string
  icon: PixelIcon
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
      <Icon aria-hidden="true" className={cn("size-10 shrink-0", iconClass)} />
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
