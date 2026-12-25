import { Container } from "@/components/shared/container"
import { cn } from "@/lib/utils"

// Coloured squares of the 48px grid, counted from the right and the top: [column, row, colour].
const pixels = [
  [1, 1, "bg-brand-turquoise/35"],
  [2, 0, "bg-primary/10"],
  [2, 3, "bg-brand-turquoise/25"],
  [4, 2, "bg-primary/8"],
  [5, 0, "bg-brand-turquoise/30"],
  [7, 3, "bg-primary/10"],
] as const

/** Header of the information pages: title and intro, with optional artwork on the right. */
export function PageHeader({
  title,
  intro,
  children,
}: {
  title: string
  intro: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative isolate overflow-hidden border-b border-border bg-gradient-to-br from-[#d9f4ef] via-[#e8f7f4] to-[#f2fbf9] dark:from-[#0b2d35] dark:via-[#0c232f] dark:to-[#0d1b27]">
      {!children && (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 max-md:hidden"
        >
          {pixels.map(([column, row, color]) => (
            <span
              key={`${column} ${row}`}
              className={cn("absolute size-12", color)}
              style={{ right: column * 48, top: row * 48 }}
            />
          ))}
        </div>
      )}
      <Container
        className={cn(
          "grid grid-cols-1 items-center gap-10 py-12 lg:py-16",
          children && "lg:grid-cols-2 lg:gap-16"
        )}
      >
        <div>
          <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px]">
            {title}
            <span className="text-primary">.</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-muted-foreground">{intro}</p>
        </div>
        {children}
      </Container>
    </section>
  )
}
