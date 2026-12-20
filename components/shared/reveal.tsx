"use client"

import { m } from "motion/react"

import { fadeUp, stagger, viewportOnce } from "@/lib/motion"

const tags = { div: m.div, li: m.li } as const

type RevealProps = {
  as?: keyof typeof tags
  className?: string
  /** Position within a grid; with `columns` it staggers items that enter together. */
  index?: number
  /** Columns in the widest layout, so a new row restarts the stagger. */
  columns?: number
  children: React.ReactNode
}

/**
 * Fades and lifts its content into place once, when it scrolls into view.
 * Each item triggers on its own, so cards far down a long mobile list still animate when reached.
 */
export function Reveal({
  as = "div",
  className,
  index = 0,
  columns = 1,
  children,
}: RevealProps) {
  const Tag = tags[as]
  return (
    <Tag
      data-reveal=""
      className={className}
      variants={fadeUp}
      custom={(index % columns) * stagger.grid}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </Tag>
  )
}
