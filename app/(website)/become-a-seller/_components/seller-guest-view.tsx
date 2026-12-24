import Image from "next/image"
import {
  LogInIcon,
  PencilLineIcon,
  ShieldCheckIcon,
  StoreIcon,
} from "lucide-react"

import { MotionLink } from "@/components/shared/motion-link"
import { Reveal } from "@/components/shared/reveal"

const steps = [
  {
    icon: PencilLineIcon,
    title: "Apply",
    text: "Submit a simple seller application.",
  },
  {
    icon: ShieldCheckIcon,
    title: "Get approved",
    text: "Our admin will review your application.",
  },
  {
    icon: StoreIcon,
    title: "Start selling",
    text: "Set up your store and publish your products.",
  },
]

// After signing in or registering, the user comes back here (the forms accept only internal paths).
const signInHref = "/login?redirect=/become-a-seller"
const registerHref = "/register?redirect=/become-a-seller"

/** State 1: signed-out visitors see the creator hero, sign-in / register links and the 3 steps. */
export function SellerGuestView() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr]">
        <Reveal>
          <h1 className="font-display text-4xl leading-[1.1] font-extrabold tracking-tight text-foreground sm:text-5xl">
            Turn your creativity into a store.
          </h1>
          <p className="mt-5 max-w-[34rem] text-lg text-muted-foreground">
            Join PixelMart as a seller and turn your digital creations into a
            professional store. Sell web templates, UI kits, illustrations, code
            and more to a growing community of creators and buyers.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <MotionLink
              href={signInHref}
              pressScale={0.98}
              className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-6 text-base font-semibold text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active"
            >
              <LogInIcon aria-hidden="true" className="size-5" />
              Sign in to apply
            </MotionLink>
            <span className="text-muted-foreground">or</span>
            <MotionLink
              href={registerHref}
              className="rounded-sm text-base font-semibold text-primary underline underline-offset-4 outline-none hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Register an account
            </MotionLink>
          </div>
        </Reveal>

        <Reveal index={1}>
          <Image
            src="/assets/seller-hero.svg"
            alt="Web templates, UI kits, illustrations and code snippets on a display platform"
            width={560}
            height={440}
            unoptimized
            loading="eager"
            className="mx-auto h-auto w-full max-w-[560px] dark:hidden"
          />
          <Image
            src="/assets/seller-hero-dark.svg"
            alt="Web templates, UI kits, illustrations and code snippets on a display platform"
            width={560}
            height={440}
            unoptimized
            loading="eager"
            className="mx-auto h-auto w-full max-w-[560px] not-dark:hidden"
          />
        </Reveal>
      </div>

      <Reveal className="mt-10 lg:mt-14">
        <ol className="grid gap-5 rounded-2xl border border-border bg-card p-5 shadow-[0_24px_48px_-24px_rgb(var(--shadow-ink)/0.2)] sm:p-6 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
          {steps.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 md:px-6">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <div>
                <h2 className="text-base font-bold text-foreground">
                  {title}
                </h2>
                <p className="text-sm text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>
    </div>
  )
}
