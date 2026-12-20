"use client"

import { XIcon } from "lucide-react"
import { useState } from "react"

import { controlClass, labelClass } from "./add-product-styles"
import { FormCard } from "./form-card"
import { RequiredMark } from "./required-mark"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { NativeSelect } from "@/components/ui/native-select"
import { Textarea } from "@/components/ui/textarea"
import type { Category } from "@/lib/types/productTypes"

/** Product name, category, descriptions and tags. Text fields are read from the form; tags live in the parent. */
export function ProductInformationCard({
  categories,
  tags,
  onTagsChange,
}: {
  categories: Category[]
  tags: string[]
  onTagsChange: (tags: string[]) => void
}) {
  const [tagText, setTagText] = useState("")

  function addTag() {
    const tag = tagText.trim().toLowerCase()
    if (tag && tag.length <= 30 && tags.length < 10 && !tags.includes(tag)) {
      onTagsChange([...tags, tag])
    }
    setTagText("")
  }

  return (
    <FormCard title="Product information">
      <div className="space-y-2">
        <Label htmlFor="product-name" className={labelClass}>
          Product name <RequiredMark />
        </Label>
        <Input
          id="product-name"
          name="name"
          maxLength={100}
          placeholder="e.g. Modern UI Kit for Websites"
          className={controlClass}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-category" className={labelClass}>
          Category <RequiredMark />
        </Label>
        <NativeSelect
          id="product-category"
          name="category"
          defaultValue=""
          className="w-full [&_select]:h-12 [&_select]:rounded-lg [&_select]:border-brand-border [&_select]:bg-white [&_select]:px-3.5 [&_select]:text-base [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"
        >
          <option value="" disabled>
            Select a category
          </option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </NativeSelect>
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-short-description" className={labelClass}>
          Short description <RequiredMark />
        </Label>
        <Input
          id="product-short-description"
          name="shortDescription"
          placeholder="A one-line summary shown on product cards"
          className={controlClass}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-full-description" className={labelClass}>
          Full description <RequiredMark />
        </Label>
        <Textarea
          id="product-full-description"
          name="fullDescription"
          rows={5}
          placeholder="Describe what is included, who it is for and how to use it"
          className={`${controlClass} h-auto min-h-32 py-3`}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-tags" className={labelClass}>
          Tags <RequiredMark />
        </Label>
        <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-lg border border-brand-border bg-white px-3 py-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-tint px-3 py-1 text-sm font-medium text-brand-midnight"
            >
              {tag}
              <button
                type="button"
                aria-label={`Remove tag ${tag}`}
                onClick={() => onTagsChange(tags.filter((t) => t !== tag))}
              >
                <XIcon aria-hidden="true" className="size-3.5" />
              </button>
            </span>
          ))}
          <input
            id="product-tags"
            value={tagText}
            onChange={(event) => setTagText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === ",") {
                event.preventDefault()
                addTag()
              }
            }}
            onBlur={addTag}
            placeholder="Type a tag and press Enter"
            className="min-w-24 flex-1 bg-transparent text-base text-brand-midnight outline-none placeholder:text-brand-steel/80"
          />
        </div>
      </div>
    </FormCard>
  )
}
