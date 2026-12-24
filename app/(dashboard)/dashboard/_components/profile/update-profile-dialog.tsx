"use client"

import { useState } from "react"
import { PencilIcon, XIcon } from "lucide-react"

import {
  UpdateProfileForm,
  type UpdateProfileFormProps,
} from "./update-profile-form"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog"

/** The "Update profile" button of the badge and the dialog it opens. */
export function UpdateProfileDialog(
  props: Omit<UpdateProfileFormProps, "onSaved">
) {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className="mt-2 inline-flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary text-[15px] font-semibold text-primary-foreground transition-colors duration-150 outline-none hover:bg-primary-hover focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 active:bg-primary-active">
        <PencilIcon aria-hidden="true" className="size-[18px]" />
        Update profile
      </DialogTrigger>

      {/* The form is mounted only while the dialog is open, so it always starts with saved values. */}
      <DialogContent
        showCloseButton={false}
        overlayClassName="bg-brand-midnight/55"
        className="flex max-h-[calc(100dvh-2rem)] flex-col gap-0 overflow-hidden rounded-3xl bg-popover p-0 text-[15px] text-foreground duration-200 sm:max-w-[1000px]"
      >
        <UpdateProfileForm {...props} onSaved={() => setOpen(false)} />
        <DialogClose
          aria-label="Close"
          className="absolute top-4 right-4 inline-flex size-10 cursor-pointer items-center justify-center rounded-xl bg-card outline-none hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"
        >
          <XIcon aria-hidden="true" className="size-5" />
        </DialogClose>
      </DialogContent>
    </Dialog>
  )
}
