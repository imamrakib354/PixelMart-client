/** "or continue with email" rule between the Google button and the form. */
export function AuthDivider({
  label = "or continue with email",
}: {
  label?: string
}) {
  return (
    <div className="my-5 flex items-center gap-4 text-sm text-brand-steel">
      <span aria-hidden="true" className="h-px flex-1 bg-brand-border" />
      <span>{label}</span>
      <span aria-hidden="true" className="h-px flex-1 bg-brand-border" />
    </div>
  )
}
