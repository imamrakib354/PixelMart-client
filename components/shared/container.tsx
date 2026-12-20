import { cn } from "@/lib/utils"

/** Page-width wrapper shared by public sections (matches the navbar and footer width). */
export function Container({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full max-w-[1600px] px-4 sm:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </div>
  )
}
