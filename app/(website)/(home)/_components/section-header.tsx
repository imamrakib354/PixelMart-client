import { ArrowRightIcon } from "lucide-react"

import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"
import { cn } from "@/lib/utils"

type SectionHeaderProps = {
  /** Id for the `<h2>`; the parent section references it with `aria-labelledby`. */
  id: string
  title: string
  subtitle: string
  action?: { label: string; href: string; variant?: "solid" | "link" }
}

/** Accent bar, H2, subtitle and an optional "view all" action. Reveals on scroll. */
export function SectionHeader({
  id,
  title,
  subtitle,
  action,
}: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <span
          aria-hidden="true"
          className="mb-3 block h-[3px] w-12 rounded-full bg-brand-teal"
        />
        <h2
          id={id}
          className="font-display text-3xl font-extrabold tracking-tight text-brand-midnight lg:text-4xl"
        >
          {title}
        </h2>
        <p className="mt-2 text-base text-brand-steel">{subtitle}</p>
      </div>

      {action && (
        <MotionLink
          href={action.href}
          pressScale={action.variant === "solid" ? 0.98 : 0.96}
          className={cn(
            "inline-flex shrink-0 items-center justify-center gap-2 rounded-lg font-semibold transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-brand-porcelain",
            action.variant === "solid"
              ? "h-12 bg-brand-teal px-6 text-[15px] text-white hover:bg-brand-teal-hover active:bg-brand-teal-active"
              : "h-10 self-start rounded-sm text-brand-teal hover:text-brand-teal-hover sm:self-auto"
          )}
        >
          {action.label}
          <MotionArrow>
            <ArrowRightIcon className="size-4" />
          </MotionArrow>
        </MotionLink>
      )}
    </Reveal>
  )
}
