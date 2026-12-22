import Image from "next/image"

import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"

/** Small rounded product picture used in the seller tables and lists. */
export function ProductThumb({
  src,
  className,
  style,
}: {
  src: string
  /** Size and shape, e.g. "size-14 rounded-lg". Defaults to 56 px. */
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <span
      aria-hidden="true"
      style={style}
      className={cn(
        "relative block size-14 shrink-0 overflow-hidden rounded-lg bg-brand-tint ring-1 ring-brand-border/60",
        className
      )}
    >
      {src && (
        <Image
          src={src}
          alt=""
          fill
          sizes="64px"
          unoptimized={skipImageOptimizer(src)}
          className="object-cover"
        />
      )}
    </span>
  )
}
