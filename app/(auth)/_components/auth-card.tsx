"use client"

import { m } from "motion/react"

import { heroFade } from "@/lib/motion"
import { cn } from "@/lib/utils"

/** White form card that fades and rises in once on load. Visual shell only. */
export function AuthCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <m.div
      data-reveal=""
      variants={heroFade}
      initial="hidden"
      animate="visible"
      className={cn(
        "w-full rounded-2xl border border-brand-border bg-white p-6 shadow-[0_24px_48px_-24px_rgb(16_37_53/0.28)] sm:p-9",
        className
      )}
    >
      {children}
    </m.div>
  )
}
