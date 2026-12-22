// Shared looks of the three overview pages. They already carry their dark versions, for the day
// the dashboard's dark mode is switched on.
export const panelClass =
  "rounded-2xl border border-brand-border bg-white shadow-[0_8px_24px_-16px_rgb(16_37_53/0.25)] dark:border-white/10 dark:bg-[#132b3b]"

export const headingClass =
  "font-display text-xl font-extrabold text-brand-midnight dark:text-white"

export const strongClass = "text-brand-midnight dark:text-white"
export const mutedClass = "text-brand-steel dark:text-brand-on-dark-muted"

/** Lifts a clickable card a little on hover. */
export const liftClass =
  "transition duration-200 outline-none hover:-translate-y-0.5 hover:border-brand-teal/50 hover:shadow-[0_16px_32px_-18px_rgb(16_37_53/0.45)] focus-visible:ring-2 focus-visible:ring-brand-teal motion-reduce:transform-none"

export const textLinkClass =
  "inline-flex items-center gap-1 rounded text-[15px] font-bold text-brand-teal-hover underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand-teal dark:text-brand-turquoise"
