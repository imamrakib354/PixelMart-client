"use client"

import { m } from "motion/react"

import { pressTransition } from "@/lib/motion"

/**
 * Wraps a button or link to give it subtle press feedback (scale down while pressed). Touch and
 * mouse presses both count; reduced-motion users get no movement via the shared MotionConfig.
 */
export function PressScale({
  scale = 0.98,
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
      whileTap={{ scale, transition: pressTransition }}
    >
      {children}
    </m.div>
  )
}
