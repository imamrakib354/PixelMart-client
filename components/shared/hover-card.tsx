"use client"

import { m } from "motion/react"

import { hoverTransition, liftVariants, zoomVariants } from "@/lib/motion"

type HoverCardProps = {
  /** Upward movement on hover, in px. */
  lift?: number
  className?: string
  "aria-labelledby"?: string
  children: React.ReactNode
}

/**
 * Card shell that rises slightly on hover and tells its `HoverZoom` / `MotionArrow` children to
 * animate. Hover is pointer-only (touch never triggers it). Colour, border and shadow stay on CSS
 * transitions in the caller's classes; only the transform is animated here.
 */
export function HoverCard({
  lift = 4,
  className,
  children,
  ...aria
}: HoverCardProps) {
  return (
    <m.article
      {...aria}
      className={className}
      variants={liftVariants(lift)}
      whileHover="hover"
      transition={hoverTransition}
    >
      {children}
    </m.article>
  )
}

/** Scales its content inside the card's clipped frame when the parent `HoverCard` is hovered. */
export function HoverZoom({
  scale = 1.03,
  className,
  children,
}: {
  scale?: number
  className?: string
  children: React.ReactNode
}) {
  return (
    <m.div
      className={className}
      variants={zoomVariants(scale)}
      transition={hoverTransition}
    >
      {children}
    </m.div>
  )
}
