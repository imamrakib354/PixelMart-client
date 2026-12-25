"use client"

import { ImageIcon, PlusIcon, XIcon } from "lucide-react"
import { useState } from "react"

import { dropzoneClass, labelClass } from "./form-styles"
import { FormCard } from "./form-card"
import { RequiredMark } from "./required-mark"
import { Input } from "@/components/ui/input"

/** An image in the form. A saved image has no file: its preview is the saved address. */
export type PickedImage = { file?: File; preview: string }

const MAX_PREVIEWS = 6

function pick(file: File): PickedImage {
  return { file, preview: URL.createObjectURL(file) }
}

/** Thumbnail (file or URL) and up to six preview images, with previews and remove buttons. */
export function ProductImagesCard({
  thumbnail,
  onThumbnailChange,
  previews,
  onPreviewsChange,
}: {
  thumbnail: PickedImage | null
  onThumbnailChange: (value: PickedImage | null) => void
  previews: PickedImage[]
  onPreviewsChange: (value: PickedImage[]) => void
}) {
  const [urlMode, setUrlMode] = useState(false)

  function setThumbnailFile(file: File | undefined) {
    if (!file) return
    if (thumbnail) URL.revokeObjectURL(thumbnail.preview)
    onThumbnailChange(pick(file))
    setUrlMode(false)
  }

  function removeThumbnail() {
    if (thumbnail) URL.revokeObjectURL(thumbnail.preview)
    onThumbnailChange(null)
  }

  function addPreviews(files: FileList | File[] | null) {
    if (!files) return
    const room = MAX_PREVIEWS - previews.length
    onPreviewsChange([
      ...previews,
      ...Array.from(files).slice(0, room).map(pick),
    ])
  }

  function removePreview(index: number) {
    URL.revokeObjectURL(previews[index].preview)
    onPreviewsChange(previews.filter((_, i) => i !== index))
  }

  return (
    <FormCard title="Product images">
      <div className="space-y-2">
        <p className={labelClass}>
          Thumbnail image <RequiredMark />
        </p>

        {thumbnail ? (
          <div className="relative w-fit">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={thumbnail.preview}
              alt="Thumbnail preview"
              className="h-36 w-52 rounded-xl border border-border object-cover"
            />
            <button
              type="button"
              onClick={removeThumbnail}
              aria-label="Remove thumbnail"
              className="absolute -top-2 -right-2 inline-flex size-7 items-center justify-center rounded-full bg-card text-foreground shadow ring-1 ring-border hover:bg-accent"
            >
              <XIcon aria-hidden="true" className="size-4" />
            </button>
          </div>
        ) : (
          <label
            className={`${dropzoneClass} min-h-36 cursor-pointer py-6`}
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault()
              setThumbnailFile(event.dataTransfer.files[0])
            }}
          >
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => setThumbnailFile(event.target.files?.[0])}
            />
            <ImageIcon
              aria-hidden="true"
              className="size-10 text-primary"
              strokeWidth={1.5}
            />
            <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2">
              Drag &amp; drop an image here, or
              <span className="rounded-md border border-primary/50 bg-card px-3 py-1 text-sm font-semibold text-primary">
                Browse
              </span>
              <span>or use image URL below</span>
            </p>
            <p className="text-xs text-muted-foreground">
              JPG, PNG or WebP, max 2MB
            </p>
          </label>
        )}

        {!thumbnail && (
          <>
            <button
              type="button"
              onClick={() => setUrlMode((value) => !value)}
              className="text-sm font-semibold text-primary underline underline-offset-4"
            >
              {urlMode ? "Hide image URL" : "Use an image URL instead"}
            </button>
            {urlMode && (
              <Input
                name="thumbnailUrl"
                type="url"
                placeholder="https://example.com/thumbnail.jpg"
                aria-label="Thumbnail image URL"
                className="h-11 border-border bg-card"
              />
            )}
          </>
        )}
      </div>

      <div className="space-y-2">
        <p className={labelClass}>
          Preview images <RequiredMark />{" "}
          <span className="font-normal text-muted-foreground">
            ({previews.length}/{MAX_PREVIEWS})
          </span>
        </p>
        <div className="grid grid-cols-3 gap-3 rounded-xl border-[1.5px] border-dashed border-primary/40 p-3">
          {previews.map((image, index) => (
            <div
              key={`${image.preview}-${index}`}
              className="relative aspect-[4/3]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.preview}
                alt={`Preview ${index + 1}`}
                className="size-full rounded-lg object-cover"
              />
              <button
                type="button"
                onClick={() => removePreview(index)}
                aria-label={`Remove preview ${index + 1}`}
                className="absolute -top-2 -right-2 inline-flex size-6 items-center justify-center rounded-full bg-card text-foreground shadow ring-1 ring-border hover:bg-accent"
              >
                <XIcon aria-hidden="true" className="size-3.5" />
              </button>
            </div>
          ))}
          {previews.length < MAX_PREVIEWS && (
            <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center gap-1 rounded-lg border-[1.5px] border-dashed border-primary/40 text-sm text-foreground hover:bg-accent/40">
              <input
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp"
                className="sr-only"
                onChange={(event) => {
                  addPreviews(event.target.files)
                  event.target.value = ""
                }}
              />
              <PlusIcon aria-hidden="true" className="size-5" />
              Add image
            </label>
          )}
        </div>
      </div>
    </FormCard>
  )
}
