/** Page heading used at the top of the admin pages. */
export function AdminPageTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="font-display text-3xl font-extrabold tracking-tight text-brand-midnight sm:text-4xl">
      {children}
    </h1>
  )
}
