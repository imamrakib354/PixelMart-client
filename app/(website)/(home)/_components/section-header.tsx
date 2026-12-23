import { ArrowRightIcon } from "lucide-react"

import { MotionArrow, MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"

type SectionHeaderProps = {
  /** Id for the `<h2>`; the parent section references it with `aria-labelledby`. */
  id: string
  title: string
  subtitle: string
  action?: { label: string; href: string }
  /** Extra controls on the right, such as slider arrows. */
  children?: React.ReactNode
}

/** H2, subtitle and an optional link or controls on the right. Reveals on scroll. */
export function SectionHeader({
  id,
  title,
  subtitle,
  action,
  children,
}: SectionHeaderProps) {
  return (
    <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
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
          className="inline-flex shrink-0 items-center gap-2 self-start rounded-sm border-b-2 border-brand-teal/20 pb-1 font-semibold text-brand-teal transition-colors duration-150 outline-none hover:border-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal sm:self-auto"
        >
          {action.label}
          <MotionArrow>
            <ArrowRightIcon className="size-4" />
          </MotionArrow>
        </MotionLink>
      )}
      {children}
    </Reveal>
  )
}
