import Image from "next/image"

import { cn } from "@/lib/utils"

// Decoration only: product artwork and plain colours as the pixels of one picture.
const tiles = [
  { image: "/assets/hero-web.webp", className: "col-span-2 row-span-2" },
  { className: "bg-brand-turquoise" },
  { className: "bg-[#ffc94d]" },
  { image: "/assets/hero-poster.webp", className: "col-span-2 row-span-2" },
  { className: "bg-brand-teal" },
  { image: "/assets/hero-source.webp" },
]

/** A 4 × 3 mosaic of things creators make. */
export function PixelMosaic() {
  return (
    <div
      aria-hidden="true"
      className="grid aspect-[4/3] w-full max-w-[600px] grid-cols-4 grid-rows-3 gap-2 sm:gap-3 lg:justify-self-end"
    >
      {tiles.map(({ image, className }, index) => (
        <div
          key={index}
          className={cn("relative overflow-hidden rounded-lg", className)}
        >
          {image && (
            <Image
              src={image}
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 640px) 50vw, 300px"
              className="object-cover object-left-top"
            />
          )}
        </div>
      ))}
    </div>
  )
}
