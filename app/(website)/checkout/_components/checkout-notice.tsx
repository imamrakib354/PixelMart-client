import Link from "next/link"
import { ArrowRightIcon, ShoppingBagIcon } from "lucide-react"

import { Container } from "@/components/shared/container"

/** Shown instead of the form when there is nothing this account can pay for. */
export function CheckoutNotice({
  title,
  message,
  href,
  linkLabel,
}: {
  title: string
  message: string
  href: string
  linkLabel: string
}) {
  return (
    <Container className="flex justify-center py-16">
      <div className="w-full max-w-lg rounded-2xl border border-brand-border bg-white p-8 text-center">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-brand-tint text-brand-teal">
          <ShoppingBagIcon aria-hidden="true" className="size-7" />
        </span>
        <h1 className="mt-4 font-display text-2xl font-extrabold text-brand-midnight">
          {title}
        </h1>
        <p className="mt-2 text-brand-steel">{message}</p>
        <Link
          href={href}
          className="mt-6 inline-flex h-12 items-center gap-2 rounded-xl bg-brand-teal px-6 font-bold text-white transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
        >
          {linkLabel}
          <ArrowRightIcon aria-hidden="true" className="size-5" />
        </Link>
      </div>
    </Container>
  )
}
