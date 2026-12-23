import { useState } from "react"
import {
  CircleCheckIcon,
  CloudUploadIcon,
  LinkIcon,
  UploadIcon,
  XIcon,
} from "lucide-react"

import { Input } from "@/components/ui/input"
import { formatFileSize } from "@/lib/format"
import { cn } from "@/lib/utils"

export type PhotoMode = "upload" | "url"

const modes = [
  { value: "upload", label: "Upload photo", icon: UploadIcon },
  { value: "url", label: "Image URL", icon: LinkIcon },
] as const

type ProfilePhotoPickerProps = {
  mode: PhotoMode
  onModeChange: (mode: PhotoMode) => void
  file: File | null
  /** Browser link of the chosen file, for the small picture in the file row. */
  filePreview: string
  onFileChange: (file: File | null) => void
  url: string
  onUrlChange: (url: string) => void
  inputClass: string
}

/** New profile photo: drop or browse for a file, or paste an image link. */
export function ProfilePhotoPicker({
  mode,
  onModeChange,
  file,
  filePreview,
  onFileChange,
  url,
  onUrlChange,
  inputClass,
}: ProfilePhotoPickerProps) {
  const [dragging, setDragging] = useState(false)

  return (
    <div role="group" aria-label="Profile photo" className="space-y-3">
      <div className="flex flex-wrap gap-2.5">
        {modes.map(({ value, label, icon: Icon }) => (
          <button
            key={value}
            type="button"
            aria-pressed={mode === value}
            onClick={() => onModeChange(value)}
            className={cn(
              "inline-flex h-11 cursor-pointer items-center gap-2 rounded-xl border px-4 font-semibold transition-colors duration-150 outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
              mode === value
                ? "border-brand-teal bg-brand-tint-hover"
                : "border-brand-border bg-white hover:border-brand-teal"
            )}
          >
            <Icon aria-hidden="true" className="size-[18px]" />
            {label}
          </button>
        ))}
      </div>

      {mode === "url" ? (
        <Input
          type="url"
          aria-label="Image link"
          placeholder="https://example.com/photo.jpg"
          pattern="https://.+"
          title="An image link that starts with https://"
          value={url}
          onChange={(event) => onUrlChange(event.target.value)}
          className={inputClass}
        />
      ) : (
        <>
          <label
            onDragOver={(event) => {
              event.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
              event.preventDefault()
              setDragging(false)
              onFileChange(event.dataTransfer.files[0] ?? null)
            }}
            className={cn(
              "flex cursor-pointer flex-col items-center rounded-2xl border-2 border-dashed border-brand-teal px-4 py-5 text-center transition-colors duration-150 focus-within:ring-2 focus-within:ring-brand-teal hover:bg-brand-tint",
              dragging ? "bg-brand-tint-hover" : "bg-brand-tint/60"
            )}
          >
            <CloudUploadIcon
              aria-hidden="true"
              strokeWidth={1.75}
              className="size-11 text-brand-teal"
            />
            <span className="mt-1.5 text-base font-bold">
              Drag and drop your photo here
            </span>
            <span>
              or{" "}
              <span className="font-bold text-brand-teal underline underline-offset-2">
                browse files
              </span>
            </span>
            <span className="mt-1 text-sm text-brand-steel">
              JPG, PNG or WEBP · Max 2 MB
            </span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                onFileChange(event.target.files?.[0] ?? null)
                // Lets the same file be picked again after removing it.
                event.target.value = ""
              }}
            />
          </label>

          {file && (
            <div className="flex items-center gap-3.5 rounded-xl border border-brand-border p-2.5">
              {/* A file from the user's computer, so next/image cannot help here. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={filePreview}
                alt=""
                className="size-14 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate font-semibold">{file.name}</p>
                <p className="text-sm text-brand-steel">
                  {formatFileSize(file.size)}
                </p>
              </div>
              <p className="flex items-center gap-1.5 text-sm font-medium text-emerald-700">
                <CircleCheckIcon
                  aria-hidden="true"
                  className="size-5 fill-emerald-600 text-white"
                />
                <span className="max-sm:sr-only">Ready to upload</span>
              </p>
              <button
                type="button"
                aria-label="Remove this photo"
                onClick={() => onFileChange(null)}
                className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg outline-none hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                <XIcon aria-hidden="true" className="size-[18px]" />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
