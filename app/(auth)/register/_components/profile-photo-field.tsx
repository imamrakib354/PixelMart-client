"use client"

import { useState } from "react"
import { CloudUploadIcon, LinkIcon, UploadIcon } from "lucide-react"

import type { ProfilePhoto } from "../_hooks/use-profile-photo"
import {
  authInputClass,
  authLabelClass,
} from "../../_components/auth-field-styles"
import { FieldError } from "../../_components/field-error"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const tabClass =
  "inline-flex h-11 items-center justify-center gap-2 rounded-lg border text-[15px] font-semibold transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"

function formatSize(bytes: number) {
  return bytes < 1024 * 1024
    ? `${Math.max(1, Math.round(bytes / 1024))} KB`
    : `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

/** Optional profile photo: choose "Upload Image" (drag & drop or browse) or paste an "Image URL". */
export function ProfilePhotoField({ photo }: { photo: ProfilePhoto }) {
  const [dragging, setDragging] = useState(false)

  return (
    <div className="space-y-2">
      <p className={authLabelClass}>
        Profile photo{" "}
        <span className="font-normal text-brand-steel">(optional)</span>
      </p>

      <div
        role="group"
        aria-label="Profile photo source"
        className="grid grid-cols-2 gap-2"
      >
        {(
          [
            ["upload", "Upload Image", UploadIcon],
            ["url", "Image URL", LinkIcon],
          ] as const
        ).map(([value, label, Icon]) => (
          <button
            key={value}
            type="button"
            aria-pressed={photo.mode === value}
            onClick={() => photo.setMode(value)}
            className={cn(
              tabClass,
              photo.mode === value
                ? "border-brand-teal bg-brand-tint text-brand-teal-hover"
                : "border-brand-border bg-white text-brand-midnight hover:border-brand-teal/50 hover:bg-brand-porcelain"
            )}
          >
            <Icon aria-hidden="true" className="size-4" />
            {label}
          </button>
        ))}
      </div>

      {photo.mode === "upload" ? (
        <label
          htmlFor="register-photo-file"
          onDragOver={(event) => {
            event.preventDefault()
            setDragging(true)
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault()
            setDragging(false)
            photo.selectFile(event.dataTransfer.files[0])
          }}
          className={cn(
            "flex cursor-pointer flex-col items-center gap-1 rounded-xl border-[1.5px] border-dashed px-4 py-5 text-center transition-colors duration-150 focus-within:ring-2 focus-within:ring-brand-teal",
            dragging
              ? "border-brand-teal bg-brand-tint"
              : "border-brand-steel/40 bg-white hover:border-brand-teal/60 hover:bg-brand-porcelain"
          )}
        >
          <CloudUploadIcon
            aria-hidden="true"
            className="size-7 text-brand-midnight"
          />
          {photo.file ? (
            <span className="text-sm text-brand-midnight">
              <span className="font-semibold">{photo.file.name}</span>{" "}
              <span className="text-brand-steel">
                ({formatSize(photo.file.size)})
              </span>
              <span className="block text-brand-steel">
                Drop or{" "}
                <span className="font-semibold text-brand-teal">browse</span> to
                replace
              </span>
            </span>
          ) : (
            <span className="text-sm text-brand-midnight">
              Drag &amp; drop an image here, or{" "}
              <span className="font-semibold text-brand-teal">
                click to browse
              </span>
            </span>
          )}
          <span className="text-xs text-brand-steel">
            JPG, PNG or WebP, max 5MB
          </span>
          <input
            id="register-photo-file"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="sr-only"
            onChange={(event) => {
              photo.selectFile(event.target.files?.[0])
              // Lets the same file be picked again after removing it.
              event.target.value = ""
            }}
          />
        </label>
      ) : (
        <Input
          id="register-photo-url"
          type="url"
          name="photoUrl"
          inputMode="url"
          autoComplete="off"
          aria-label="Profile photo link"
          placeholder="https://example.com/photo.jpg"
          value={photo.url}
          onChange={(event) => photo.changeUrl(event.target.value)}
          onBlur={photo.touchUrl}
          aria-invalid={photo.error ? true : undefined}
          aria-describedby={photo.error ? "register-photo-error" : undefined}
          className={authInputClass}
        />
      )}

      <FieldError id="register-photo-error" message={photo.error} />
    </div>
  )
}
