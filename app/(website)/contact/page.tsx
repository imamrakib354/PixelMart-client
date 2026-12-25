import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRightIcon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

import { PageHeader } from "../_components/page-header"
import { Container } from "@/components/shared/container"
import { SocialLinks } from "@/components/shared/social-links"
import { helpTopics } from "@/lib/data/help"
import { placeholderContact } from "@/lib/data/navigation"

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach PixelMart, and where to find quick answers.",
}

const headingClass =
  "font-display text-3xl font-extrabold tracking-tight text-foreground lg:text-4xl"

const channels = [
  {
    Icon: MailIcon,
    title: "Email",
    text: "Best for questions about an order or your account.",
    value: placeholderContact.email,
    href: `mailto:${placeholderContact.email}`,
  },
  {
    Icon: PhoneIcon,
    title: "Phone",
    text: placeholderContact.hours,
    value: placeholderContact.phone,
  },
  {
    Icon: MapPinIcon,
    title: "Address",
    text: "For letters and documents.",
    value: placeholderContact.address,
  },
]

/** Contact details only: there is no message form (docs/design/ROUTE_MAP.md). */
export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact us"
        intro="Write to us about an order, your account or selling on PixelMart. Include the order number if you have one."
      />

      <section aria-labelledby="reach-heading" className="py-12 lg:py-16">
        <Container>
          <h2 id="reach-heading" className={headingClass}>
            Ways to reach us
          </h2>
          <p className="mt-2 text-base text-muted-foreground">
            PixelMart has not launched yet, so these details are placeholders.
          </p>
          <ul className="mt-10 grid gap-5 md:grid-cols-3 lg:gap-6">
            {channels.map(({ Icon, title, text, value, href }) => (
              <li
                key={title}
                className="flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <span className="flex size-12 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-foreground">
                  {title}
                </h3>
                <p className="mt-2 mb-5 text-base text-muted-foreground">
                  {text}
                </p>
                {href ? (
                  <a
                    href={href}
                    className="mt-auto self-start rounded-sm text-base font-semibold break-all text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {value}
                  </a>
                ) : (
                  <p className="mt-auto text-base font-semibold text-foreground">
                    {value}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="answers-heading"
        className="bg-section py-12 lg:py-16"
      >
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <h2 id="answers-heading" className={headingClass}>
              Need an answer now?
            </h2>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              The Help Center covers the common questions, and you can ask your
              own there at any time.
            </p>
            <p className="mt-8 font-semibold text-foreground">Follow us</p>
            <SocialLinks
              className="mt-2 -ml-2"
              linkClassName="text-foreground outline-none hover:bg-accent hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
            />
          </div>
          <ul className="divide-y divide-border border-y border-border">
            {helpTopics.map(({ id, label, Icon }) => (
              <li key={id}>
                <Link
                  href={`/help?topic=${id}#questions`}
                  className="group flex h-16 items-center gap-4 rounded-sm px-1 text-lg font-semibold text-foreground outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <Icon aria-hidden="true" className="size-5 text-primary" />
                  {label}
                  <ArrowRightIcon
                    aria-hidden="true"
                    className="ml-auto size-5 text-primary transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  )
}
