import { SearchIcon, type LucideIcon } from "lucide-react"

import { NativeSelect } from "@/components/ui/native-select"

const selectClass =
  "w-full sm:w-auto [&_select]:h-12 [&_select]:rounded-xl [&_select]:border-input [&_select]:bg-field [&_select]:pl-11 [&_select]:pr-10 [&_select]:text-base [&_select]:text-foreground [&_svg]:size-5 [&_svg]:text-foreground"

/** Search box with a magnifier icon. */
export function SearchBox({
  label,
  placeholder,
  defaultValue,
}: {
  label: string
  placeholder: string
  defaultValue?: string
}) {
  return (
    <label className="relative block w-full lg:w-auto lg:flex-1 lg:basis-64">
      <span className="sr-only">{label}</span>
      <SearchIcon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
      />
      <input
        type="search"
        name="search"
        defaultValue={defaultValue}
        placeholder={placeholder}
        className="h-12 w-full rounded-xl border border-input bg-field pr-4 pl-12 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/20"
      />
    </label>
  )
}

/** Dropdown with a leading icon. The first option is the default. */
export function SelectBox({
  label,
  icon: Icon,
  options,
  name,
  defaultValue,
}: {
  label: string
  icon: LucideIcon
  options: { value: string; label: string }[]
  /** The URL parameter it sets, inside a FilterBar. */
  name?: string
  defaultValue?: string
}) {
  return (
    <div className="relative w-full sm:w-auto">
      <Icon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-4 z-10 size-5 -translate-y-1/2 text-foreground"
      />
      <NativeSelect
        aria-label={label}
        name={name}
        defaultValue={defaultValue}
        className={selectClass}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </NativeSelect>
    </div>
  )
}
