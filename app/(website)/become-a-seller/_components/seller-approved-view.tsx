import Image from "next/image"
import {
  PartyPopperIcon,
  StoreIcon,
  SquareArrowOutUpRightIcon,
} from "lucide-react"

import { SellerStatusBadge } from "./seller-status-badge"
import { MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"
import type { SellerApplication } from "@/lib/types/sellerTypes"

/** State 4: an existing seller sees their approval and store, never the application form. */
export function SellerApprovedView({
  application,
}: {
  application: SellerApplication | null
}) {
  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <Reveal className="grid items-center gap-8 rounded-2xl border border-border bg-card p-6 shadow-[0_24px_48px_-24px_rgb(var(--shadow-ink)/0.28)] sm:p-10 lg:grid-cols-[1fr_1fr]">
        <div className="text-center lg:text-left">
          <PartyPopperIcon
            aria-hidden="true"
            className="mx-auto size-12 text-primary lg:mx-0"
          />
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            You&apos;re already a seller!
          </h1>
          <div className="mt-4">
            <SellerStatusBadge status="approved" />
          </div>
          <p className="mt-4 text-base text-muted-foreground">
            Your store has been approved! You can now manage your store, publish
            products and grow your business on PixelMart.
          </p>

          {application && (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-surface p-4 text-left">
              <StoreIcon
                aria-hidden="true"
                className="size-6 shrink-0 text-primary"
              />
              <div className="min-w-0">
                <p className="text-sm text-muted-foreground">Store name</p>
                <p className="truncate text-base font-bold text-foreground">
                  {application.storeName}
                </p>
              </div>
            </div>
          )}

          <MotionLink
            href="/dashboard/seller"
            pressScale={0.98}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active"
          >
            <SquareArrowOutUpRightIcon aria-hidden="true" className="size-5" />
            Go to Seller Dashboard
          </MotionLink>
          <MotionLink
            href="/products"
            className="mt-4 inline-block rounded-sm text-base font-semibold text-primary underline underline-offset-4 outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Explore products
          </MotionLink>
        </div>

        <Image
          src="/assets/seller-store.svg"
          alt="An online storefront with product tiles"
          width={480}
          height={400}
          unoptimized
          loading="eager"
          className="mx-auto h-auto w-full max-w-[480px] dark:hidden"
        />
        <Image
          src="/assets/seller-store-dark.svg"
          alt="An online storefront with product tiles"
          width={480}
          height={400}
          unoptimized
          loading="eager"
          className="mx-auto h-auto w-full max-w-[480px] not-dark:hidden"
        />
      </Reveal>
    </div>
  )
}
