"use client"

import { PencilIcon, UserRoundIcon } from "lucide-react"

import type { ProfilePhoto } from "../_hooks/use-profile-photo"
import { cn } from "@/lib/utils"

/**
 * Circular live preview of the chosen profile photo with edit/remove actions.
 * Sits to the right of the form on large screens and stacks under the photo field on mobile.
 */
export function ProfilePreview({
  photo,
  className,
}: {
  photo: ProfilePhoto
  className?: string
}) {
  return (
    <aside
      aria-label="Profile preview"
      className={cn(
        "flex flex-col items-center rounded-2xl bg-surface px-5 py-6 text-center",
        className
      )}
    >
      <h2 className="text-[15px] font-bold text-foreground">
        Profile preview
      </h2>

      <div className="relative mt-5">
        <div className="flex size-36 items-center justify-center overflow-hidden rounded-full border-4 border-card bg-accent shadow-[0_0_0_1px_var(--border)] lg:size-44">
          {photo.previewSrc ? (
            // Plain <img>: previews blob: URLs and arbitrary user-provided hosts that next/image cannot optimise.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={photo.previewSrc}
              alt="Profile photo preview"
              onError={photo.markBroken}
              className="size-full object-cover"
            />
          ) : (
            <UserRoundIcon
              aria-hidden="true"
              className="size-16 text-primary/60 lg:size-20"
            />
          )}
        </div>
        <button
          type="button"
          onClick={photo.openPicker}
          aria-label={
            photo.previewSrc ? "Replace profile photo" : "Choose profile photo"
          }
          className="absolute right-1 bottom-1 inline-flex size-10 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-sm transition-colors duration-150 outline-none hover:bg-accent hover:text-primary-hover focus-visible:ring-2 focus-visible:ring-ring"
        >
          <PencilIcon aria-hidden="true" className="size-4" />
        </button>
      </div>

      <p className="mt-5 max-w-[14rem] text-sm text-muted-foreground">
        This is how your profile photo will look.
      </p>

      {photo.previewSrc && (
        <button
          type="button"
          onClick={photo.remove}
          className="mt-3 rounded-sm text-sm font-semibold text-primary transition-colors duration-150 outline-none hover:text-primary-hover hover:underline focus-visible:ring-2 focus-visible:ring-ring"
        >
          Remove photo
        </button>
      )}
    </aside>
  )
}
