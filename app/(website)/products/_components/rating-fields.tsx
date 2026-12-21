import { StarIcon } from "lucide-react"

import { ratingOptions } from "../_lib/explore"

/** Minimum rating radios (field `rating`, "" = any rating). */
export function RatingFields({ value }: { value: string }) {
  const selected = ratingOptions.some((option) => option.value === value)
    ? value
    : ""

  return (
    <fieldset>
      <legend className="sr-only">Minimum rating</legend>
      <ul className="space-y-1">
        {ratingOptions.map((option) => (
          <li key={option.label}>
            <label className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-2.5 text-[15px] transition-colors hover:bg-brand-tint has-[:checked]:bg-brand-tint">
              <input
                type="radio"
                name="rating"
                value={option.value}
                defaultChecked={option.value === selected}
                className="size-4 accent-brand-teal [color-scheme:light]"
              />
              {option.stars > 0 && (
                <span aria-hidden="true" className="flex">
                  {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon
                      key={i}
                      className={
                        i < option.stars
                          ? "size-4 fill-brand-rating text-brand-rating"
                          : "size-4 text-brand-border"
                      }
                    />
                  ))}
                </span>
              )}
              <span className="font-medium">{option.label}</span>
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  )
}
