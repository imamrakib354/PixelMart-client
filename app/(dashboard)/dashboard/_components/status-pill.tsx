const tones = {
  green: "bg-emerald-50 text-emerald-700",
  red: "bg-red-50 text-red-600",
  amber: "bg-amber-100 text-amber-800",
  neutral: "bg-brand-tint text-brand-midnight",
  slate: "bg-slate-100 text-slate-700",
} as const

/** Small rounded label for roles and statuses. */
export function StatusPill({
  tone,
  children,
}: {
  tone: keyof typeof tones
  children: React.ReactNode
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold ${tones[tone]}`}
    >
      {children}
    </span>
  )
}
