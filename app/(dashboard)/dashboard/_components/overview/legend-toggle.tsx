import { cn } from "@/lib/utils"

/** Legend entry that shows or hides its series. */
export function LegendToggle({
  label,
  color,
  shown,
  onToggle,
  onDark = false,
}: {
  label: string
  color: string
  shown: boolean
  onToggle: () => void
  onDark?: boolean
}) {
  return (
    <button
      type="button"
      aria-pressed={shown}
      title={shown ? `Hide ${label}` : `Show ${label}`}
      onClick={onToggle}
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded-lg px-2.5 text-[15px] font-semibold transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
        onDark
          ? "text-white hover:bg-white/10"
          : "text-foreground hover:bg-accent",
        !shown && "line-through opacity-50"
      )}
    >
      <span
        aria-hidden="true"
        className="size-3 rounded-[4px]"
        style={{ background: color }}
      />
      {label}
    </button>
  )
}
