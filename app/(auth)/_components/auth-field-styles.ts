/**
 * Shared look of auth text inputs (shadcn `Input` + Signal Market tokens).
 * Light mode only for now: `dark:bg-white` cancels shadcn's dark input fill, because next-themes
 * adds `.dark` for dark-OS visitors. Swap it for dark tokens when dark mode is implemented.
 */
export const authInputClass =
  "h-12 rounded-lg border-brand-border bg-white px-3.5 dark:bg-white text-base text-brand-midnight placeholder:text-brand-steel/80 transition-[border-color,box-shadow] duration-150 hover:border-brand-teal/50 focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20 md:text-base"

/** Shared look of auth field labels. */
export const authLabelClass = "text-[15px] font-bold text-brand-midnight"
