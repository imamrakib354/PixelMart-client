"use client"

import { m } from "motion/react"

import { heroCard, heroGroup, heroItem } from "@/lib/motion"

// Small client wrappers so the hero itself stays a Server Component.
// Variants and timing live in lib/motion.ts; the provider (reduced motion, lazy features)
// comes from the public layout. Everything runs once on load, nothing loops.

const items = {
  div: m.div,
  h1: m.h1,
  p: m.p,
} as const

type ClassProps = { className?: string; children: React.ReactNode }

/** Staggers its `HeroItem` children (heading → description → CTA) once on load. */
export function HeroStagger({ className, children }: ClassProps) {
  return (
    <m.div
      data-reveal=""
      className={className}
      variants={heroGroup}
      initial="hidden"
      animate="visible"
    >
      {children}
    </m.div>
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
    <Tag id={id} className={className} variants={heroItem}>
      {children}
    </Tag>
  )
}

/** One banner product: slides in from its side of the screen, one after another. */
export function HeroCard({
  index,
  fromLeft,
  className,
  children,
}: ClassProps & { index: number; fromLeft: boolean }) {
  return (
    <m.li
      data-reveal=""
      className={className}
      variants={heroCard}
      custom={{ index, fromLeft }}
      initial="hidden"
      animate="visible"
    >
      {children}
    </m.li>
  )
}
