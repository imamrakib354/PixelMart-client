import { AsteriskIcon, CodeXmlIcon, PenToolIcon, PlusIcon } from "lucide-react"

/** Decorative 3D-style tiles for the Explore hero (pure CSS, hidden from screen readers). */
export function ExploreHeroArt() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative hidden h-full min-h-[220px] w-full md:block"
    >
      {/* Soft glow behind the tiles. */}
      <div className="absolute top-1/2 left-1/2 size-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/60 blur-3xl dark:bg-brand-turquoise/20" />

      {/* Yellow code tile. */}
      <div className="absolute top-3 left-[6%] flex size-24 -rotate-12 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-200 to-amber-400 shadow-[0_18px_30px_-10px_rgb(180_120_10/0.55),inset_0_2px_0_rgb(255_255_255/0.6),inset_0_-6px_0_rgb(217_150_20/0.35)]">
        <CodeXmlIcon
          className="size-12 text-brand-midnight"
          strokeWidth={2.4}
        />
      </div>

      {/* Big teal pen tile. */}
      <div className="absolute top-8 left-[30%] flex size-44 rotate-[8deg] items-center justify-center rounded-[2.5rem] bg-gradient-to-br from-brand-turquoise via-[#14b3a6] to-brand-teal shadow-[0_28px_40px_-14px_rgb(0_92_90/0.6),inset_0_3px_0_rgb(255_255_255/0.5),inset_0_-10px_0_rgb(0_80_80/0.25)]">
        <PenToolIcon
          className="size-20 fill-white/30 text-white drop-shadow-[0_6px_8px_rgb(0_60_60/0.35)]"
          strokeWidth={2}
        />
      </div>

      {/* Purple asterisk tile. */}
      <div className="absolute right-[2%] bottom-3 flex size-24 rotate-[14deg] items-center justify-center rounded-3xl bg-gradient-to-br from-violet-300 to-violet-500 shadow-[0_18px_30px_-10px_rgb(91_58/0.5),inset_0_2px_0_rgb(255_255_255/0.5),inset_0_-6px_0_rgb(91_33_182/0.3)]">
        <AsteriskIcon className="size-14 text-white" strokeWidth={3} />
      </div>

      <PlusIcon
        className="absolute top-2 right-[22%] size-6 text-primary"
        strokeWidth={3}
      />
      <PlusIcon
        className="absolute bottom-10 left-[22%] size-5 text-primary"
        strokeWidth={3}
      />
      <PlusIcon
        className="absolute top-1/2 right-[2%] size-4 text-violet-400"
        strokeWidth={3}
      />
    </div>
  )
}
