import { ApplicationProcessPanel } from "./application-process-panel"
import { SellerApplicationForm } from "./seller-application-form"
import { Reveal } from "@/components/shared/reveal"

/** State 2: a buyer without an application sees the form with the process panel beside it. */
export function SellerApplyView({ email }: { email: string }) {
  return (
    <div className="mx-auto w-full max-w-[1100px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <Reveal className="text-center">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
          Create your seller store
        </h1>
        <p className="mt-3 text-base text-muted-foreground">
          Apply to become a seller on PixelMart. Fill in the details below to
          submit your application.
        </p>
      </Reveal>

      <Reveal
        index={1}
        className="mt-8 grid items-start gap-6 lg:grid-cols-[1.65fr_1fr]"
      >
        <SellerApplicationForm defaultEmail={email} />
        <ApplicationProcessPanel />
      </Reveal>
    </div>
  )
}
