/** White rounded card with a heading, used for each section of the Add Product form. */
export function FormCard({
  title,
  icon,
  children,
}: {
  title: string
  icon?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <section className="rounded-2xl border border-brand-border bg-white p-5 shadow-[0_8px_24px_-16px_rgb(16_37_53/0.25)] sm:p-6">
      <h2 className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-brand-midnight">
        {icon}
        {title}
      </h2>
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  )
}
