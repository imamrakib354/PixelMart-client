"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowUpRightIcon, FolderDownIcon } from "lucide-react"
import { m } from "motion/react"

import {
  headingClass,
  mutedClass,
  panelClass,
  strongClass,
  textLinkClass,
} from "../../../_components/overview/overview-styles"
import { DownloadButton } from "@/components/product/download-button"
import { skipImageOptimizer } from "@/lib/image"
import { fadeUp, stagger } from "@/lib/motion"
import { cn } from "@/lib/utils"

type ShelfItem = {
  id: string
  name: string
  thumbnailUrl: string
  fileType: string
  size: string
  /** For example "Downloaded yesterday". */
  note: string
}

/** The buyer's files: the last downloaded ones, and those not downloaded yet. */
export function DownloadShelf({
  recent,
  waiting,
}: {
  recent: ShelfItem[]
  waiting: ShelfItem[]
}) {
  const router = useRouter()
  // Without any download yet, the files to download come first.
  const [tab, setTab] = useState(recent.length ? "recent" : "waiting")
  const items = tab === "recent" ? recent : waiting

  return (
    <section
      id="downloads"
      aria-labelledby="downloads-heading"
      className="scroll-mt-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 id="downloads-heading" className={cn(headingClass, "text-2xl")}>
          Your downloads
        </h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <div
            role="group"
            aria-label="Which downloads"
            className="inline-flex rounded-xl border border-brand-border bg-white p-1 dark:border-white/10 dark:bg-[#132b3b]"
          >
            {[
              { id: "recent", label: "Recently accessed" },
              { id: "waiting", label: "Not downloaded yet" },
            ].map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={tab === id}
                onClick={() => setTab(id)}
                className={cn(
                  "h-10 rounded-lg px-2.5 text-sm font-bold whitespace-nowrap transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand-teal sm:px-3.5 sm:text-[15px]",
                  tab === id
                    ? "bg-brand-teal text-white"
                    : "text-brand-steel hover:bg-brand-tint hover:text-brand-midnight dark:text-brand-on-dark-muted dark:hover:bg-white/10 dark:hover:text-white"
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <Link href="/dashboard/buyer/purchases" className={textLinkClass}>
            All purchases
            <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </div>

      {items.length === 0 ? (
        <div className={cn(panelClass, "mt-4 px-6 py-10 text-center")}>
          <FolderDownIcon
            aria-hidden="true"
            className="mx-auto size-10 text-brand-teal dark:text-brand-turquoise"
          />
          <p className={cn("mt-2 font-bold", strongClass)}>
            {tab === "recent"
              ? "You have not downloaded anything yet"
              : recent.length
                ? "You have downloaded everything you own"
                : "Your library is empty"}
          </p>
          <p className={mutedClass}>
            {tab === "recent"
              ? "Files you download appear here, the latest first."
              : recent.length
                ? "You can download any of it again."
                : "Files unlock as soon as a payment is verified."}
          </p>
        </div>
      ) : (
        <ul key={tab} className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item, index) => (
            <m.li
              key={item.id}
              variants={fadeUp}
              custom={index * stagger.grid}
              initial="hidden"
              animate="visible"
              className={cn(
                panelClass,
                "group overflow-hidden transition-shadow hover:shadow-[0_18px_34px_-18px_rgb(16_37_53/0.45)]"
              )}
            >
              <Link
                href={`/products/${item.id}`}
                tabIndex={-1}
                aria-hidden="true"
                className="relative block aspect-[16/9] overflow-hidden bg-brand-tint"
              >
                {item.thumbnailUrl && (
                  <Image
                    src={item.thumbnailUrl}
                    alt=""
                    fill
                    sizes="(min-width: 1280px) 360px, (min-width: 640px) 50vw, 100vw"
                    unoptimized={skipImageOptimizer(item.thumbnailUrl)}
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
                  />
                )}
                <span className="absolute top-3 left-3 rounded-lg bg-white/95 px-2.5 py-1 text-sm font-extrabold text-brand-midnight uppercase shadow-sm">
                  {item.fileType}
                </span>
              </Link>
              <div className="flex items-center gap-3 p-4">
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${item.id}`}
                    className={cn(
                      "block truncate font-bold underline-offset-4 outline-none hover:underline focus-visible:underline",
                      strongClass
                    )}
                  >
                    {item.name}
                  </Link>
                  <p className={cn("truncate text-sm", mutedClass)}>
                    {item.size} · {item.note}
                  </p>
                </div>
                <DownloadButton
                  productId={item.id}
                  name={item.name}
                  fileType={item.fileType}
                  // The product moves to "Recently accessed".
                  onDownloaded={() => router.refresh()}
                  className="inline-flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand-tint text-brand-teal-hover transition-colors outline-none hover:bg-brand-teal hover:text-white focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 dark:bg-brand-turquoise/15 dark:text-brand-turquoise"
                />
              </div>
            </m.li>
          ))}
        </ul>
      )}
    </section>
  )
}
