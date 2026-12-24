import { cardClass } from "../dashboard-styles"
import { cn } from "@/lib/utils"

export type ProfileDetail = {
  label: string
  value?: string | null
  /** Makes the value a link to another website. */
  href?: string
}

/** The details the user can change with "Update profile". */
export function ProfileDetails({
  title,
  details,
}: {
  title: string
  details: ProfileDetail[]
}) {
  return (
    <section className={cn(cardClass, "p-5 sm:p-6")}>
      <h2 className="font-display text-xl font-extrabold text-foreground">
        {title}
      </h2>
      <dl className="mt-2 divide-y divide-border">
        {details.map(({ label, value, href }) => (
          <div
            key={label}
            className="grid gap-x-4 gap-y-0.5 py-3.5 last:pb-0 sm:grid-cols-[150px_minmax(0,1fr)]"
          >
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="leading-relaxed break-words text-foreground">
              {!value ? (
                <span className="text-muted-foreground italic">Not added yet</span>
              ) : href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded font-semibold text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {value}
                </a>
              ) : (
                value
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
