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
      <Reveal className="grid items-center gap-8 rounded-2xl border border-brand-border bg-white p-6 shadow-[0_24px_48px_-24px_rgb(16_37_53/0.28)] sm:p-10 lg:grid-cols-[1fr_1fr]">
        <div className="text-center lg:text-left">
          <PartyPopperIcon
            aria-hidden="true"
            className="mx-auto size-12 text-brand-teal lg:mx-0"
          />
          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-brand-midnight sm:text-4xl">
            You&apos;re already a seller!
          </h1>
          <div className="mt-4">
            <SellerStatusBadge status="approved" />
          </div>
          <p className="mt-4 text-base text-brand-steel">
            Your store has been approved! You can now manage your store, publish
            products and grow your business on PixelMart.
          </p>

          {application && (
            <div className="mt-6 flex items-center gap-3 rounded-xl bg-brand-porcelain p-4 text-left">
              <StoreIcon
                aria-hidden="true"
                className="size-6 shrink-0 text-brand-teal"
              />
              <div className="min-w-0">
                <p className="text-sm text-brand-steel">Store name</p>
                <p className="truncate text-base font-bold text-brand-midnight">
                  {application.storeName}
                </p>
              </div>
            </div>
          )}

          <MotionLink
            href="/dashboard/seller"
            pressScale={0.98}
            className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-brand-teal px-6 text-base font-semibold text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 active:bg-brand-teal-active"
          >
            <SquareArrowOutUpRightIcon aria-hidden="true" className="size-5" />
            Go to Seller Dashboard
          </MotionLink>
          <MotionLink
            href="/products"
            className="mt-4 inline-block rounded-sm text-base font-semibold text-brand-teal underline underline-offset-4 outline-none hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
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
          className="mx-auto h-auto w-full max-w-[480px]"
        />
      </Reveal>
    </div>
  )
}
