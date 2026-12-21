import Image from "next/image"

import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"

type SellerAvatarProps = {
  name: string
  image?: string | null
  /** Diameter in px. */
  size: number
  className?: string
}

/** Circular seller photo with an initials fallback. Decorative: the name is always shown beside it. */
export function SellerAvatar({
  name,
  image,
  size,
  className,
}: SellerAvatarProps) {
  const initials = name
    .split(/\s+/)
    .map((part) => part.charAt(0))
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <span
      aria-hidden="true"
      style={{ width: size, height: size }}
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-tint text-xs font-bold text-brand-teal-hover",
        className
      )}
    >
      {image ? (
        <Image
          src={image}
          alt=""
          width={size * 2}
          height={size * 2}
          unoptimized={skipImageOptimizer(image)}
          className="size-full object-cover"
        />
      ) : (
        initials
      )}
    </span>
  )
}
