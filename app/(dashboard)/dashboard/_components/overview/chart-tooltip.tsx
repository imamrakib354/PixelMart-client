/** The dark box shown over a chart: a title and one line per value. */
export function ChartTooltipBox({
  title,
  rows,
  note,
}: {
  title: string
  rows: { label: string; value: string; color: string }[]
  note?: string
}) {
  return (
    <div className="min-w-44 rounded-xl border border-white/10 bg-brand-midnight px-3.5 py-3 text-sm text-white shadow-xl">
      <p className="font-bold">{title}</p>
      <ul className="mt-1.5 space-y-1">
        {rows.map((row) => (
          <li key={row.label} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 rounded-[3px]"
              style={{ background: row.color }}
            />
            <span className="text-white/75">{row.label}</span>
            <span className="ml-auto pl-4 font-bold tabular-nums">
              {row.value}
            </span>
          </li>
        ))}
      </ul>
      {note && <p className="mt-2 text-xs text-white/60">{note}</p>}
    </div>
  )
}
