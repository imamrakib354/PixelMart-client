import { PRODUCT_FILE_TYPES } from "@/lib/data/product-file-types"

const options = [
  { value: "", label: "All" },
  ...PRODUCT_FILE_TYPES.map((type) => ({
    value: type,
    label: type.toUpperCase(),
  })),
]

/** File type radios (field `fileType`, "" = all types). */
export function FileTypeFields({ value }: { value: string }) {
  const selected = options.some((option) => option.value === value) ? value : ""

  return (
    <fieldset>
      <legend className="sr-only">File type</legend>
      <ul className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <li key={option.label}>
            <label className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border px-3 py-2.5 text-[15px] font-medium transition-colors hover:border-primary/50 hover:bg-accent has-[:checked]:border-primary has-[:checked]:bg-accent">
              <input
                type="radio"
                name="fileType"
                value={option.value}
                defaultChecked={option.value === selected}
                className="size-4 accent-primary"
              />
              {option.label}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
