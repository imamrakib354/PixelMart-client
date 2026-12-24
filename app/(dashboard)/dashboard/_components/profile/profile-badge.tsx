import Image from "next/image"

import type { DashboardRole } from "../dashboard-navigation"
import { UserAvatar, type NavUser } from "@/components/shared/user-menu"
import { formatDate } from "@/lib/format"
import { cn } from "@/lib/utils"

// Each role has its own header: a soft colour and a small drawing in public/assets.
const headers: Record<DashboardRole, { tag: string; color: string }> = {
  buyer: { tag: "PixelMart buyer", color: "bg-[#e2edf9] dark:bg-[#17293d]" },
  seller: { tag: "PixelMart seller", color: "bg-[#fdebd9] dark:bg-[#33261d]" },
  admin: { tag: "PixelMart staff", color: "bg-[#e6e6f9] dark:bg-[#24233f]" },
}

export type ProfileUser = NavUser & { createdAt: Date }

const roleLabels: Record<DashboardRole, string> = {
  buyer: "Buyer",
  seller: "Seller",
  admin: "Administrator",
}

type ProfileBadgeProps = {
  role: DashboardRole
  user: ProfileUser
  /** Large name on the badge: the store name for sellers. */
  title: string
  /** The seller's own name, shown under the store name as "by Demo Maliha". */
  storeOwner?: string
  /** The "Update profile" button. The preview in the dialog has none. */
  children?: React.ReactNode
}

/** The account as an ID badge. Email, status and join date can never be edited by the user. */
export function ProfileBadge({
  role,
  user,
  title,
  storeOwner,
  children,
}: ProfileBadgeProps) {
  const facts = [
    { label: "Email", value: user.email },
    { label: "Status", value: "Active" },
    { label: "Member since", value: formatDate(user.createdAt.toISOString()) },
  ]

  return (
    <article className="overflow-hidden rounded-3xl border border-border bg-card shadow-[0_24px_44px_-30px_rgb(var(--shadow-ink)/0.55)]">
      <div
        className={cn(
          "relative h-[168px] overflow-hidden",
          headers[role].color
        )}
      >
        <Image
          src={`/assets/profile-cover-${role}.svg`}
          alt=""
          width={336}
          height={168}
          unoptimized
          loading="eager"
          className="absolute top-0 left-[max(100%_-_336px,-8px)] max-w-none dark:hidden"
        />
        <Image
          src={`/assets/profile-cover-${role}-dark.svg`}
          alt=""
          width={336}
          height={168}
          unoptimized
          loading="eager"
          className="absolute top-0 left-[max(100%_-_336px,-8px)] max-w-none not-dark:hidden"
        />
        {/* The hole for a lanyard. */}
        <span
          aria-hidden="true"
          className="absolute top-4 left-1/2 h-3 w-[72px] -translate-x-1/2 rounded-full bg-card ring-[5px] ring-foreground/80"
        />
        <span className="absolute top-12 left-6 flex items-center gap-2 rounded-lg bg-card py-1 pr-3 pl-2 font-display text-[15px] font-extrabold text-foreground">
          <Image
            src="/assets/pixelmart-footer-mark.svg"
            alt=""
            width={24}
            height={24}
            unoptimized
          />
          {headers[role].tag}
        </span>
      </div>

      <div className="px-6 pb-6">
        <UserAvatar
          user={user}
          className="-mt-16 size-36 rounded-[22px] ring-[5px] ring-card after:hidden [&>*]:rounded-[22px] [&>*]:text-5xl"
        />
        <h2 className="mt-5 font-display text-[28px] leading-tight font-extrabold tracking-tight break-words text-foreground">
          {title}
        </h2>
        <p className="mt-0.5 font-semibold text-primary">
          {storeOwner ? `by ${storeOwner}` : roleLabels[role]}
        </p>

        <dl className="mt-5 text-[15px]">
          {facts.map(({ label, value }) => (
            <div
              key={label}
              className="flex justify-between gap-4 border-t border-dashed border-border py-3"
            >
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="flex min-w-0 items-center gap-2 text-right font-semibold text-foreground">
                {label === "Status" && (
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-[2px] bg-success"
                  />
                )}
                <span className="min-w-0 break-words">{value}</span>
              </dd>
            </div>
          ))}
        </dl>

        {children}
      </div>
    </article>
  )
}
