import Link from "next/link"

type PlaceholderPageProps = {
  title: string
  description: string
}

/** Minimal "coming soon" body for routes whose features are not built yet. */
export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="mx-auto flex w-full max-w-[760px] flex-col items-start gap-4 px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <h1 className="font-display text-3xl font-bold tracking-tight text-brand-midnight sm:text-4xl">
        {title}
      </h1>
      <p className="text-lg text-brand-steel">{description}</p>
      <Link
        href="/"
        className="rounded-sm font-semibold text-brand-teal underline-offset-4 outline-none hover:text-brand-teal-hover hover:underline focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
      >
        Back to home
      </Link>
    </section>
  )
}
