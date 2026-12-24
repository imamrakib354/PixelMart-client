"use client"

import { m } from "motion/react"

import { heroGroup, heroItem } from "@/lib/motion"

// Small client wrappers so the hero itself stays a Server Component.
// Variants and timing live in lib/motion.ts; the provider (reduced motion, lazy features)
// comes from the public layout. Everything here runs once on load.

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
