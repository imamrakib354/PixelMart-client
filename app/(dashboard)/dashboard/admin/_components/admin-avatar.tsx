/** Round teal avatar showing the first letter of a name (design only, no image). */
export function AdminAvatar({
  name,
  className = "size-11 text-lg",
}: {
  name: string
  className?: string
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-brand-teal font-semibold text-white ${className}`}
    >
      {name.charAt(0).toUpperCase()}
    </span>
  )
}
