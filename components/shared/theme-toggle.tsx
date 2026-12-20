import { SunIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/**
 * Light/dark mode toggle — design only for now.
 * TODO: wire to `useTheme()` from next-themes (make this a client component,
 * swap Sun/Moon by `resolvedTheme`) once dark mode tokens exist.
 */
export function ThemeToggle({ className }: { className?: string }) {
  return (
    <button
      type="button"
      aria-label="Toggle light and dark mode"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-lg border border-brand-border bg-white text-brand-midnight transition-colors duration-150 outline-none hover:bg-brand-tint hover:text-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white",
        className
      )}
    >
      <SunIcon aria-hidden="true" className="size-5" />
    </button>
  )
}
