"use client"

import { LazyMotion, MotionConfig, domAnimation } from "motion/react"

/**
 * One provider for the public site. `LazyMotion` + `m` components ship only the animation, hover,
 * tap and in-view features (about half the size of full `motion`), and `strict` fails loudly if a
 * full `motion.*` component is imported by mistake. `reducedMotion="user"` turns transform
 * animations (rise, lift, zoom, nudge) into instant changes for users who prefer less motion.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}
