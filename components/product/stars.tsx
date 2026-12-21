import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** Five read-only stars, filled up to the rounded rating. Decorative: pair it with text. */
export function Stars({
  value,
  className,
}: {
  value: number
  /** Star size, e.g. "size-4". */
  className?: string
}) {
  const filled = Math.round(value)
  return (
    <span aria-hidden="true" className="inline-flex gap-0.5">
      {Array.from({ length: 5 }, (_, index) => (
        <StarIcon
          key={index}
          className={cn(
            "size-4",
            index < filled
              ? "fill-brand-rating text-brand-rating"
              : "fill-brand-border/60 text-brand-border",
            className
          )}
        />
      ))}
    </span>
  )
}
