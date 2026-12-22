"use client"

import { useEffect, useRef } from "react"
import { animate, useReducedMotion } from "motion/react"

import { formatBdt, formatCount } from "@/lib/format"
import { ease } from "@/lib/motion"

/** A figure that counts up when it appears and moves to its new value when a filter changes. */
export function AnimatedNumber({
  value,
  money = false,
}: {
  /** A count, or paisa when `money` is set. */
  value: number
  money?: boolean
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const shown = useRef(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const show = (number: number) => {
      shown.current = number
      if (ref.current)
        ref.current.textContent = money
          ? formatBdt(number)
          : formatCount(number)
    }
    if (reducedMotion) {
      show(value)
      return
    }
    const step = money ? 100 : 1
    const animation = animate(shown.current, value, {
      duration: 0.8,
      ease,
      // Whole numbers on the way, the exact value at the end.
      onUpdate: (now) => show(Math.round(now / step) * step),
      onComplete: () => show(value),
    })
    return () => animation.stop()
  }, [value, money, reducedMotion])

  return (
    <span ref={ref} className="tabular-nums">
      {money ? formatBdt(value) : formatCount(value)}
    </span>
  )
}
