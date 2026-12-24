"use client"

import { useState } from "react"

import { ApplicationReviewPanel } from "./application-review-panel"
import { ApplicationTable } from "./application-table"
import type { AdminSellerApplication, Pagination } from "@/lib/types/adminTypes"

/** Applications table and review panel. Only the selected application's id is kept in state. */
export function ApplicationWorkspace({
  applications,
  pagination,
}: {
  applications: AdminSellerApplication[]
  pagination: Pagination
}) {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  // Falls back to the first row when nothing is selected or the selected one left this list.
  const selected =
    applications.find((application) => application.id === selectedId) ??
    applications[0] ??
    null

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 xl:grid-cols-[1fr_420px]">
      <ApplicationTable
        applications={applications}
        pagination={pagination}
        selectedId={selected?.id ?? null}
        onSelect={setSelectedId}
      />
      <ApplicationReviewPanel key={selected?.id} application={selected} />
    </div>
  )
}
