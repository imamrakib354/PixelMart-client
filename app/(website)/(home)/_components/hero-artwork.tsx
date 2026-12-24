"use client"

import Image from "next/image"
import Link from "next/link"
import { m } from "motion/react"

import { heroPiece } from "@/lib/motion"
import { cn } from "@/lib/utils"

// The places are percentages of the artwork box: a group below the search on phones and tablets,
// and the whole hero from the `xl` size, where the pieces sit left and right of the search.
// `lift` answers a hovered example search.
const pieces = [
  {
    src: "/assets/hero-web.webp",
    size: [1216, 832],
    label: "Website templates",
    category: "website-templates",
    place:
      "top-[2%] left-0 z-10 w-[46%] -rotate-3 xl:top-[9%] xl:left-[2%] xl:w-[21.5%]",
    lift: "group-has-[[data-kind=web]:hover]/hero:scale-105",
    radius: "rounded-[2.2%/3.2%]",
  },
  {
    src: "/assets/hero-poster.webp",
    size: [624, 832],
    label: "Graphics",
    category: "graphics",
    place:
      "top-0 right-[4%] z-20 w-[25%] rotate-6 xl:top-[7%] xl:right-[3%] xl:w-[11.5%]",
    lift: "group-has-[[data-kind=poster]:hover]/hero:scale-105",
    radius: "rounded-[2%/1.5%]",
  },
  {
    src: "/assets/hero-source.webp",
    size: [1056, 688],
    label: "Source code",
    category: "source-code",
    place:
      "bottom-[4%] left-[2%] z-30 w-[46%] rotate-2 xl:bottom-[10%] xl:left-[3.5%] xl:w-[20%]",
    lift: "group-has-[[data-kind=code]:hover]/hero:scale-105",
    radius: "rounded-[2.2%/3.3%]",
  },
  {
    src: "/assets/hero-slide.webp",
    size: [1088, 613],
    label: "Presentation templates",
    category: "presentation-templates",
    place:
      "right-0 bottom-[6%] z-30 w-[46%] -rotate-3 xl:right-[2.5%] xl:bottom-[8%] xl:w-[20%]",
    lift: "group-has-[[data-kind=slide]:hover]/hero:scale-105",
    radius: "rounded-[2.1%/3.7%]",
  },
  {
    src: "/assets/hero-ui.webp",
    size: [496, 1018],
    label: "UI kits",
    category: "ui-kits",
    place:
      "top-[18%] left-[40%] z-40 w-[21%] -rotate-3 xl:top-[27%] xl:right-[15%] xl:left-auto xl:w-[9%] xl:rotate-3",
    lift: "group-has-[[data-kind=ui]:hover]/hero:scale-105",
    radius: "rounded-[16%/7.8%]",
  },
]

/** Five kinds of products around the search. Each piece opens its category on Explore. */
export function HeroArtwork({ className }: { className?: string }) {
  return (
    <ul
      aria-label="Browse by product type"
      className={cn(
        "relative aspect-4/3 xl:pointer-events-none xl:absolute xl:inset-0 xl:aspect-auto",
        className
      )}
    >
      {pieces.map((piece, index) => (
        <li
          key={piece.src}
          className={cn(
            "pointer-events-auto absolute focus-within:z-50 hover:z-50",
            piece.place
          )}
        >
          <m.div
            data-reveal=""
            variants={heroPiece}
            custom={index}
            initial="hidden"
            animate="visible"
          >
            <Link
              href={`/products?category=${piece.category}`}
              className={cn(
                "group/piece relative block shadow-[0_28px_44px_-20px_rgb(var(--shadow-ink)/0.45),0_4px_12px_-4px_rgb(var(--shadow-ink)/0.12)] transition-transform duration-300 ease-out outline-none hover:scale-105 focus-visible:ring-4 focus-visible:ring-brand-turquoise dark:shadow-[0_28px_44px_-18px_rgb(0_0_0/0.8)]",
                piece.radius,
                piece.lift
              )}
            >
              <Image
                src={piece.src}
                alt=""
                width={piece.size[0]}
                height={piece.size[1]}
                priority
                sizes="(min-width: 1280px) 22vw, 46vw"
                className="h-auto w-full"
              />
              <span className="absolute bottom-3 left-1/2 -translate-x-1/2 rounded-lg bg-tooltip px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-white opacity-0 shadow-lg transition-opacity duration-200 group-hover/piece:opacity-100 group-focus-visible/piece:opacity-100">
                {piece.label}
              </span>
            </Link>
          </m.div>
        </li>
      ))}
    </ul>
  )
}
