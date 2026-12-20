import { useEffect, useState } from "react"

import { isHttpsUrl } from "@/lib/validation"

export type PhotoMode = "upload" | "url"

export const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
export const MAX_IMAGE_BYTES = 5 * 1024 * 1024

/**
 * State for the optional profile photo on the register form: either a selected file (uploaded to
 * ImgBB only when the form is submitted) or a direct https image link, plus the live preview.
 */
export function useProfilePhoto() {
  const [mode, setMode] = useState<PhotoMode>("upload")
  const [file, setFile] = useState<File | null>(null)
  const [filePreview, setFilePreview] = useState<string | null>(null)
  const [url, setUrl] = useState("")
  const [urlBroken, setUrlBroken] = useState(false)
  const [urlTouched, setUrlTouched] = useState(false)
  const [fileError, setFileError] = useState<string>()

  // Frees the blob URL when it is replaced, removed or the form unmounts.
  useEffect(() => {
    return () => {
      if (filePreview) URL.revokeObjectURL(filePreview)
    }
  }, [filePreview])

  function selectFile(selected: File | undefined) {
    if (!selected) return
    if (!ALLOWED_IMAGE_TYPES.includes(selected.type)) {
      setFileError("Only JPG, PNG or WebP images are allowed.")
      return
    }
    if (selected.size > MAX_IMAGE_BYTES) {
      setFileError("Image must be 5MB or smaller.")
      return
    }
    setFileError(undefined)
    setFile(selected)
    setFilePreview(URL.createObjectURL(selected))
  }

  function changeUrl(value: string) {
    setUrl(value)
    setUrlBroken(false)
  }

  /** Clears the photo for the active source. */
  function remove() {
    if (mode === "upload") {
      setFile(null)
      setFilePreview(null)
      setFileError(undefined)
    } else {
      setUrl("")
      setUrlBroken(false)
      setUrlTouched(false)
    }
  }

  /** Opens the file picker (upload) or focuses the link field (URL) so the photo can be replaced. */
  function openPicker() {
    if (mode === "upload")
      document.getElementById("register-photo-file")?.click()
    else document.getElementById("register-photo-url")?.focus()
  }

  /** Called when the preview image cannot be loaded. */
  function markBroken() {
    if (mode === "url") {
      setUrlBroken(true)
    } else {
      setFile(null)
      setFilePreview(null)
      setFileError("This file could not be read as an image.")
    }
  }

  const urlValue = url.trim()
  const urlValid = urlValue === "" || isHttpsUrl(urlValue)

  const urlError =
    mode === "url" && urlValue
      ? !urlValid
        ? "Enter a valid https image link."
        : urlBroken
          ? "This link did not load as an image."
          : undefined
      : undefined

  const previewSrc =
    mode === "upload"
      ? filePreview
      : urlValue && urlValid && !urlBroken
        ? urlValue
        : null

  /** Message to show under the photo field (URL errors appear after blur or a submit attempt). */
  const error =
    mode === "upload" ? fileError : urlTouched ? urlError : undefined

  /** Checks the photo on submit; returns an error message or undefined when fine/empty. */
  function validate(): string | undefined {
    setUrlTouched(true)
    return mode === "upload" ? fileError : urlError
  }

  return {
    mode,
    setMode,
    file,
    url,
    changeUrl,
    touchUrl: () => setUrlTouched(true),
    previewSrc,
    error,
    selectFile,
    remove,
    openPicker,
    markBroken,
    validate,
  }
}

export type ProfilePhoto = ReturnType<typeof useProfilePhoto>
