"use client"

import { useTheme } from "next-themes"
import { MoonIcon, SunIcon } from "lucide-react"

const segmentClass =
  "inline-flex h-9 w-9 items-center justify-center rounded-[10px] transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 max-[359px]:w-7 sm:w-11 lg:max-xl:w-9"

/** Sun/moon switch for the navbar and the dashboards. CSS marks the active side, so it is right on first paint. */
export function ThemeToggle() {
  const { setTheme } = useTheme()

  return (
    <div
      role="group"
      aria-label="Theme"
      className="inline-flex shrink-0 items-center rounded-xl bg-accent/60 p-0.5"
    >
      <button
        type="button"
        aria-label="Light mode"
        onClick={() => setTheme("light")}
        className={`${segmentClass} bg-primary text-primary-foreground dark:bg-transparent dark:text-muted-foreground dark:hover:text-foreground`}
      >
        <SunIcon aria-hidden="true" className="size-5" />
      </button>
      <button
        type="button"
        aria-label="Dark mode"
        onClick={() => setTheme("dark")}
        className={`${segmentClass} text-muted-foreground hover:text-foreground dark:bg-primary dark:text-primary-foreground dark:hover:text-primary-foreground`}
      >
        <MoonIcon aria-hidden="true" className="size-5" />
      </button>
    </div>
  )
}
