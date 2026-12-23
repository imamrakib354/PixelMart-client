import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Loader2Icon, LockKeyholeIcon } from "lucide-react"
import { toast } from "react-toastify"

import { ProfileBadge, type ProfileUser } from "./profile-badge"
import { ProfilePhotoPicker, type PhotoMode } from "./profile-photo-picker"
import type { DashboardRole } from "../dashboard-navigation"
import { DialogClose, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { updateMyProfile } from "@/lib/actions/profile"
import { uploadProductImage } from "@/lib/actions/product"
import type { ProfileInput, UserProfile } from "@/lib/types/profileTypes"
import type { SellerApplication } from "@/lib/types/sellerTypes"
import { isHttpsUrl } from "@/lib/validation"

const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"]
const MAX_IMAGE_BYTES = 2 * 1024 * 1024

const inputClass =
  "h-12 rounded-xl border-brand-border bg-white px-3.5 text-base text-brand-midnight transition-[border-color,box-shadow] duration-150 hover:border-brand-teal/50 focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20 md:text-base dark:bg-white"

const phoneRule = {
  type: "tel",
  pattern: "\\+?[0-9][0-9\\s\\-]{6,18}[0-9]",
  title: "A phone number such as +880 1712-345678",
}

function Field({
  label,
  note,
  wide,
  children,
}: {
  label: string
  /** Small text on the right, e.g. "Optional". */
  note?: string
  wide?: boolean
  children: React.ReactNode
}) {
  return (
    <label className={wide ? "sm:col-span-2" : undefined}>
      <span className="mb-1.5 flex items-baseline justify-between font-bold">
        {label}
        {note && (
          <span className="text-sm font-normal text-brand-steel">{note}</span>
        )}
      </span>
      {children}
    </label>
  )
}

/** A value the user can see but not change. */
function LockedField({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="mb-1.5 font-bold">{label}</p>
      <p className="flex h-12 items-center justify-between gap-3 rounded-xl bg-[#eaf0f3] px-3.5 text-base text-brand-steel">
        <span className="truncate">{value}</span>
        <LockKeyholeIcon aria-hidden="true" className="size-[18px] shrink-0" />
      </p>
    </div>
  )
}

export type UpdateProfileFormProps = {
  role: DashboardRole
  user: ProfileUser
  /** Buyers and admins. */
  profile?: UserProfile
  /** Sellers. */
  store?: SellerApplication
  onSaved: () => void
}

/** The form next to a live preview of the badge. All current details are filled in. */
export function UpdateProfileForm({
  role,
  user,
  profile,
  store,
  onSaved,
}: UpdateProfileFormProps) {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [name, setName] = useState(user.name)
  const [about, setAbout] = useState(
    store?.storeDescription ?? profile?.bio ?? ""
  )
  const [mode, setMode] = useState<PhotoMode>("upload")
  const [url, setUrl] = useState(user.image ?? "")
  const [file, setFile] = useState<File | null>(null)
  const [filePreview, setFilePreview] = useState("")

  // Frees the browser link of the chosen file when it is replaced or the dialog closes.
  useEffect(() => {
    return () => URL.revokeObjectURL(filePreview)
  }, [filePreview])

  function changeFile(next: File | null) {
    if (next && !IMAGE_TYPES.includes(next.type)) {
      toast.error("Only JPG, PNG or WEBP images are allowed.")
      return
    }
    if (next && next.size > MAX_IMAGE_BYTES) {
      toast.error("The photo must be 2 MB or smaller.")
      return
    }
    setFile(next)
    setFilePreview(next ? URL.createObjectURL(next) : "")
  }

  // The photo in the preview: the new one, or the current one.
  const newPhoto = mode === "upload" ? filePreview : isHttpsUrl(url) ? url : ""

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const input = Object.fromEntries(
      new FormData(event.currentTarget)
    ) as ProfileInput

    setSaving(true)
    try {
      if (mode === "upload" && file) {
        const photo = new FormData()
        photo.append("image", file)
        const upload = await uploadProductImage(photo)
        if (upload.error !== undefined) {
          toast.error(upload.error)
          return
        }
        input.image = upload.url
      } else if (mode === "url" && url && url !== user.image) {
        input.image = url
      }

      const { error } = await updateMyProfile(input)
      if (error) {
        toast.error(error)
        return
      }
      toast.success("Profile updated.")
      onSaved()
      router.refresh()
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex min-h-0 flex-col">
      <div className="min-h-0 overflow-y-auto lg:grid lg:grid-cols-[376px_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
        {/* On small screens the badge leaves out its details, so the form is close by. */}
        <div className="bg-brand-tint/60 p-3 sm:p-5 lg:overflow-y-auto max-lg:[&_dl]:hidden">
          <p className="mb-3 font-bold text-brand-teal-hover">
            Live profile preview
          </p>
          <ProfileBadge
            role={role}
            user={{ ...user, name, image: newPhoto || user.image }}
            title={store?.storeName ?? name}
            storeOwner={store && name}
          />
          <p className="mt-3 text-center text-sm text-brand-steel">
            This is how your badge will look.
          </p>
        </div>

        <div className="p-5 lg:overflow-y-auto lg:px-7 lg:py-6">
          <DialogTitle className="mb-4 font-display text-[28px] leading-tight font-extrabold tracking-tight">
            Update profile
          </DialogTitle>

          <p className="mb-1.5 font-bold">Profile photo</p>
          <ProfilePhotoPicker
            mode={mode}
            onModeChange={setMode}
            file={file}
            filePreview={filePreview}
            onFileChange={changeFile}
            url={url}
            onUrlChange={setUrl}
            inputClass={inputClass}
          />

          <div className="mt-5 grid grid-cols-1 gap-x-4 gap-y-4 sm:grid-cols-2">
            <Field label="Full name">
              <Input
                name="name"
                required
                maxLength={60}
                autoComplete="name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                className={inputClass}
              />
            </Field>
            <Field label="Phone">
              <Input
                {...phoneRule}
                name={store ? "contactPhone" : "phone"}
                required={!!store}
                autoComplete="tel"
                defaultValue={store?.contactPhone ?? profile?.phone}
                className={inputClass}
              />
            </Field>

            {store && (
              <LockedField label="Store name" value={store.storeName} />
            )}
            <div className={store ? undefined : "sm:col-span-2"}>
              <LockedField label="Email" value={user.email} />
              <p className="mt-1 text-sm text-brand-steel">
                Your sign-in email can&apos;t be changed.
              </p>
            </div>

            {store && (
              <>
                <Field label="Contact email">
                  <Input
                    name="contactEmail"
                    type="email"
                    required
                    defaultValue={store.contactEmail}
                    className={inputClass}
                  />
                </Field>
                <Field label="Portfolio link" note="Optional">
                  <Input
                    name="portfolioUrl"
                    type="url"
                    placeholder="https://"
                    defaultValue={store.portfolioUrl}
                    className={inputClass}
                  />
                </Field>
              </>
            )}

            <Field
              wide
              label={store ? "About the store" : "Bio"}
              note={`${about.length} / ${store ? 500 : 300}`}
            >
              <Textarea
                name={store ? "storeDescription" : "bio"}
                required={!!store}
                minLength={store ? 20 : undefined}
                maxLength={store ? 500 : 300}
                value={about}
                onChange={(event) => setAbout(event.target.value)}
                className={`${inputClass} h-[104px] resize-none py-3`}
              />
            </Field>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2.5 border-t border-brand-border px-5 py-4 lg:px-7">
        <DialogClose
          type="button"
          disabled={saving}
          className="inline-flex h-12 cursor-pointer items-center justify-center rounded-xl border border-brand-border bg-white px-6 font-semibold transition-colors duration-150 outline-none hover:border-brand-teal hover:bg-brand-tint focus-visible:ring-2 focus-visible:ring-brand-teal max-sm:flex-1"
        >
          Cancel
        </DialogClose>
        <button
          type="submit"
          disabled={saving}
          className="inline-flex h-12 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-teal px-6 font-semibold whitespace-nowrap text-white transition-colors duration-150 outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:opacity-80 max-sm:flex-1 max-sm:px-3"
        >
          {saving && (
            <Loader2Icon aria-hidden="true" className="size-5 animate-spin" />
          )}
          {saving ? "Saving…" : "Save changes"}
        </button>
      </div>
    </form>
  )
}
