"use client"

import { motion, MotionConfig, type Variants } from "motion/react"

// Small client wrappers so the hero itself stays a Server Component.
// Motion tokens come from docs/design/MOTION_AND_INTERACTION.md (ease-out, rise-md).
// `reducedMotion="user"` drops transforms and keeps a plain fade when the OS asks for less motion.

const easeOut = [0.22, 1, 0.36, 1] as const

const staggerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easeOut },
  },
}

const items = {
  div: motion.div,
  h1: motion.h1,
  p: motion.p,
} as const

type ClassProps = { className?: string; children: React.ReactNode }

/** Applies the user's reduced-motion preference to everything inside. */
export function HeroMotionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}

/** Staggers its `HeroItem` children (heading → description → CTA) once on load. */
export function HeroStagger({ className, children }: ClassProps) {
  return (
    <motion.div
      className={className}
      variants={staggerVariants}
      initial="hidden"
      animate="visible"
    >
      {children}
    </motion.div>
  )
}

/** A child that rises 16px and fades in as part of a `HeroStagger`. */
export function HeroItem({
  as = "div",
  id,
  className,
  children,
}: ClassProps & { as?: keyof typeof items; id?: string }) {
  const Tag = items[as]
  return (
    <Tag id={id} className={className} variants={itemVariants}>
      {children}
    </Tag>
  )
}

/** Artwork that fades and slides gently in from the right, once. */
export function HeroArtwork({ className, children }: ClassProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 48 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.15, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}

/** Search panel that reveals with a subtle upward transition, after the hero text. */
export function SearchReveal({ className, children }: ClassProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4, ease: easeOut }}
    >
      {children}
    </motion.div>
  )
}
