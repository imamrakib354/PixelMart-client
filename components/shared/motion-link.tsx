"use client"

import Link from "next/link"
import { m } from "motion/react"

import { arrowVariants, hoverTransition, pressTransition } from "@/lib/motion"

const MLink = m.create(Link)

// DOM animation/drag handlers clash with Motion's own props of the same names.
type MotionLinkProps = Omit<
  React.ComponentProps<typeof Link>,
  "onAnimationStart" | "onDrag" | "onDragStart" | "onDragEnd"
> & {
  /** Scale while pressed. Keep close to 1 for large buttons. */
  pressScale?: number
}

/**
 * `next/link` with press feedback and a hover state that child `MotionArrow`s react to.
 * Do not use it for links that carry a full-card `::after` overlay: a transform would resize it.
 */
export function MotionLink({ pressScale = 0.97, ...props }: MotionLinkProps) {
  return (
    <MLink
      {...props}
      whileHover="hover"
      whileTap={{ scale: pressScale, transition: pressTransition }}
      transition={hoverTransition}
    />
  )
}

/** Wraps an arrow icon; nudges 3px right when the surrounding link or card is hovered. */
export function MotionArrow({ children }: { children: React.ReactNode }) {
  return (
    <m.span
      aria-hidden="true"
      className="inline-flex"
      variants={arrowVariants}
      transition={hoverTransition}
    >
      {children}
    </m.span>
  )
}
