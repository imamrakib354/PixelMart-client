import { StatusPill } from "../../../_components/status-pill"
import type { ApplicationStatus } from "@/lib/types/adminTypes"

const pills = {
  pending: { tone: "amber", label: "Pending" },
  approved: { tone: "green", label: "Approved" },
  rejected: { tone: "red", label: "Rejected" },
} as const

/** Coloured label for an application's status. */
export function ApplicationStatusPill({
  status,
}: {
  status: ApplicationStatus
}) {
  return (
    <StatusPill tone={pills[status].tone}>{pills[status].label}</StatusPill>
  )
}
