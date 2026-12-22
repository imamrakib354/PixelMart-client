import { cn } from "@/lib/utils"

/** A selectable payment gateway. Its details open inside the card when it is chosen. */
export function GatewayOption({
  value,
  name,
  description,
  icon: Icon,
  logo,
  selected,
  onSelect,
  children,
}: {
  value: string
  name: string
  description: string
  icon: React.ComponentType<{ className?: string }>
  logo: React.ReactNode
  selected: boolean
  onSelect: () => void
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border-2 transition-colors",
        selected
          ? "border-brand-teal bg-brand-tint/50"
          : "border-brand-border bg-white hover:border-brand-teal/50"
      )}
    >
      <label className="flex cursor-pointer items-center gap-3.5 rounded-2xl px-4 py-4 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand-teal sm:px-5">
        <input
          type="radio"
          name="gateway"
          value={value}
          checked={selected}
          onChange={onSelect}
          className="peer sr-only"
        />
        <span
          aria-hidden="true"
          className={cn(
            "flex size-5 shrink-0 items-center justify-center rounded-full border-2 bg-white",
            selected ? "border-brand-teal" : "border-brand-steel/50"
          )}
        >
          {selected && <span className="size-2.5 rounded-full bg-brand-teal" />}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block font-display text-lg font-extrabold text-brand-midnight">
            {name}
          </span>
          <span className="flex items-center gap-2 text-[15px] text-brand-steel">
            <Icon className="size-4 shrink-0" />
            {description}
          </span>
        </span>
        <span aria-hidden="true" className="hidden shrink-0 min-[400px]:block">
          {logo}
        </span>
      </label>
      {/* Hidden, not removed, so typed billing details survive a change of gateway. */}
      <div hidden={!selected} className="px-4 pb-4 sm:px-5 sm:pb-5">
        {children}
      </div>
    </div>
  )
}
