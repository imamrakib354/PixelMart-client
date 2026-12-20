import { MoonIcon, SunIcon } from "lucide-react"

/**
 * Segmented sun/moon toggle. Light is the only active mode for now; the moon segment is
 * disabled until dark mode is built (then wire both segments to `useTheme()`).
 */
export function DashboardThemeToggle() {
  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex items-center rounded-xl bg-brand-tint/60 p-0.5"
    >
      <button
        type="button"
        aria-label="Light mode"
        aria-pressed="true"
        className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-brand-teal text-white outline-none focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 focus-visible:ring-offset-white sm:w-11"
      >
        <SunIcon aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        disabled
        aria-label="Dark mode (coming soon)"
        title="Dark mode is coming soon"
        className="inline-flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-[10px] text-brand-midnight/50 sm:w-11"
      >
        <MoonIcon aria-hidden="true" className="size-5" />
      </button>
    </div>
  )
}
