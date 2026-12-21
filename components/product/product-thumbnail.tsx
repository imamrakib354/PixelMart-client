import Image from "next/image"

import { HoverZoom } from "@/components/shared/hover-card"
import { skipImageOptimizer } from "@/lib/image"
import type { ImageRef } from "@/lib/types/product"
import { cn } from "@/lib/utils"

type ProductThumbnailProps = {
  image: ImageRef
  /** Alt text, e.g. "Nexus SaaS preview". */
  alt: string
  sizes: string
  priority?: boolean
  /** Must position the box (e.g. `relative aspect-[4/3]` or `absolute inset-0`) and set its radius. */
  className?: string
}

/**
 * Cropped product image that zooms slightly inside its clipped frame when the parent `HoverCard`
 * is hovered. SVGs and images from unlisted hosts skip the image optimizer.
 */
export function ProductThumbnail({
  image,
  alt,
  sizes,
  priority,
  className,
}: ProductThumbnailProps) {
  return (
    <div className={cn("overflow-hidden bg-brand-tint", className)}>
      <HoverZoom scale={1.03} className="absolute inset-0">
        <Image
          src={image.url}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          unoptimized={skipImageOptimizer(image.url)}
          className="object-cover"
        />
      </HoverZoom>
    </div>
  )
}
