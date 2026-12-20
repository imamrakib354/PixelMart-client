import Image from "next/image"
import Link from "next/link"

import { cn } from "@/lib/utils"

type BrandLogoProps = {
  /** `default` for light surfaces, `onDark` for the midnight footer. */
  variant?: "default" | "onDark"
  /** `md` is the navbar size, `lg` the footer size. */
  size?: "md" | "lg"
  className?: string
}

const sizes = {
  md: { mark: 40, text: "text-[28px]" },
  lg: { mark: 52, text: "text-[36px]" },
} as const

/** PixelMart mark plus live Manrope wordmark; always links home. */
export function BrandLogo({
  variant = "default",
  size = "md",
  className,
}: BrandLogoProps) {
  const { mark, text } = sizes[size]

  return (
    <Link
      href="/"
      aria-label="PixelMart home"
      className={cn(
        "group/logo inline-flex items-center gap-3 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-offset-2",
        variant === "onDark"
          ? "focus-visible:ring-brand-turquoise focus-visible:ring-offset-brand-midnight"
          : "focus-visible:ring-brand-teal focus-visible:ring-offset-white",
        className
      )}
    >
      <Image
        src="/assets/pixelmart-footer-mark.svg"
        alt=""
        aria-hidden="true"
        width={mark}
        height={Math.round((mark * 107) / 103)}
        unoptimized
        priority
        className="shrink-0 opacity-95 transition-opacity duration-200 group-hover/logo:opacity-100"
      />
      <span
        className={cn(
          "font-display leading-none font-extrabold tracking-tight",
          text,
          variant === "onDark" ? "text-white" : "text-brand-midnight"
        )}
      >
        PixelMart
      </span>
    </Link>
  )
}
