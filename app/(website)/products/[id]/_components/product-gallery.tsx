"use client"

import { useState } from "react"
import Image from "next/image"
import { ChevronLeftIcon, ChevronRightIcon, Maximize2Icon } from "lucide-react"

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { skipImageOptimizer } from "@/lib/image"
import { cn } from "@/lib/utils"

const arrowClass =
  "absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-brand-midnight shadow-[0_6px_16px_-6px_rgb(16_37_53/0.35)] backdrop-blur transition outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal"

/** Main preview with previous/next, a counter, thumbnails and a full-screen view. */
export function ProductGallery({
  images,
  name,
}: {
  images: string[]
  name: string
}) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const count = images.length
  const current = images[index]

  function move(step: number) {
    setIndex((index + step + count) % count)
  }

  return (
    <div className="space-y-3">
      <div className="group relative overflow-hidden rounded-3xl border border-brand-border bg-brand-porcelain">
        <div className="relative aspect-[4/3]">
          <Image
            src={current}
            alt={`${name}: preview ${index + 1} of ${count}`}
            fill
            priority
            sizes="(min-width: 1024px) 58vw, 100vw"
            unoptimized={skipImageOptimizer(current)}
            className="object-cover"
          />
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Previous image"
              className={cn(arrowClass, "left-4")}
            >
              <ChevronLeftIcon aria-hidden="true" className="size-5" />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Next image"
              className={cn(arrowClass, "right-4")}
            >
              <ChevronRightIcon aria-hidden="true" className="size-5" />
            </button>
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-brand-midnight/75 px-3 py-1 text-sm font-semibold text-white tabular-nums backdrop-blur">
              {index + 1} / {count}
            </span>
          </>
        )}

        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="View full screen"
          className="absolute top-4 right-4 inline-flex size-10 items-center justify-center rounded-xl bg-white/90 text-brand-midnight shadow-sm backdrop-blur transition outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <Maximize2Icon aria-hidden="true" className="size-[18px]" />
        </button>
      </div>

      {count > 1 && (
        <ul className="grid grid-cols-4 gap-3">
          {images.map((image, imageIndex) => (
            <li key={image}>
              <button
                type="button"
                onClick={() => setIndex(imageIndex)}
                aria-label={`Show image ${imageIndex + 1}`}
                aria-current={imageIndex === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 bg-brand-porcelain transition outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2",
                  imageIndex === index
                    ? "border-brand-teal"
                    : "border-transparent opacity-75 hover:opacity-100"
                )}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="15vw"
                  unoptimized={skipImageOptimizer(image)}
                  className="object-cover"
                />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-[min(1100px,calc(100%-2rem))] gap-0 overflow-hidden rounded-2xl bg-white p-0 sm:max-w-[min(1100px,calc(100%-2rem))]">
          <DialogTitle className="sr-only">
            {name}: preview {index + 1} of {count}
          </DialogTitle>
          <div className="relative aspect-[4/3] w-full bg-brand-porcelain">
            <Image
              src={current}
              alt={`${name}: preview ${index + 1} of ${count}`}
              fill
              sizes="100vw"
              unoptimized={skipImageOptimizer(current)}
              className="object-contain"
            />
            {count > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous image"
                  className={cn(arrowClass, "left-4")}
                >
                  <ChevronLeftIcon aria-hidden="true" className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next image"
                  className={cn(arrowClass, "right-4")}
                >
                  <ChevronRightIcon aria-hidden="true" className="size-5" />
                </button>
              </>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
