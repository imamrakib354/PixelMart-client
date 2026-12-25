import type { LucideIcon } from "lucide-react"

const buttonClass =
  "inline-flex h-12 cursor-pointer items-center justify-center rounded-xl px-6 text-base font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"

/** Look of the buttons and links on a StatusPage. */
export const primaryButton = `${buttonClass} bg-primary text-primary-foreground hover:bg-primary-hover`
export const secondaryButton = `${buttonClass} border border-border bg-card text-foreground hover:bg-hover`

/** One centred message with buttons: used by the 404, Unauthorized and Error pages. */
export function StatusPage({
  icon: Icon,
  label,
  title,
  description,
  children,
}: {
  icon: LucideIcon
  /** Small text above the title, e.g. "Error 404". */
  label: string
  title: string
  description: string
  /** The buttons. */
  children: React.ReactNode
}) {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="flex size-20 items-center justify-center rounded-3xl bg-accent text-primary">
        <Icon aria-hidden="true" className="size-10" strokeWidth={1.75} />
      </span>
      <p className="mt-6 font-mono text-sm font-bold text-primary">{label}</p>
      <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 text-lg text-balance text-muted-foreground">
        {description}
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
    </section>
  )
}
