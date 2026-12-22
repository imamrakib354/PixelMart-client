"use client"

import { useEffect, useRef, useState } from "react"

import { cn } from "@/lib/utils"

/**
 * A review's text, cut to one or two lines. "Read more" appears only when the text does not
 * fit, and opens the whole comment in place.
 */
export function ReviewComment({
  text,
  lines = 2,
  className,
}: {
  text: string
  lines?: 1 | 2
  className?: string
}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [open, setOpen] = useState(false)
  const [clipped, setClipped] = useState(false)

  // Whether the text fits depends on the width, so it is measured again after every resize.
  useEffect(() => {
    const element = ref.current
    if (!element || open) return
    const observer = new ResizeObserver(() =>
      setClipped(element.scrollHeight > element.clientHeight + 1)
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [open, text])

  return (
    <div className={cn("text-[15px] leading-relaxed", className)}>
      <p
        ref={ref}
        className={cn(
          "break-words",
          !open && (lines === 1 ? "line-clamp-1" : "line-clamp-2")
        )}
      >
        {text}
      </p>
      {(clipped || open) && (
        <button
          type="button"
          aria-expanded={open}
          onClick={(event) => {
            // A click here must not also select the row or card around it.
            event.stopPropagation()
            setOpen(!open)
          }}
          className="rounded-sm text-sm font-semibold text-brand-teal underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          {open ? "Show less" : "Read more"}
        </button>
      )}
    </div>
  )
}
