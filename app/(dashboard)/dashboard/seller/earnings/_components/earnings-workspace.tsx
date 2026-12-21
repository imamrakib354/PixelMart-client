"use client"

import { useState } from "react"

import { StatementDetail } from "./statement-detail"
import { StatementsList } from "./statements-list"
import { earningsStatements } from "../../_lib/seller-demo"

/** Statements on the left, the chosen month on the right. Only the chosen month is state. */
export function EarningsWorkspace() {
  const [selectedKey, setSelectedKey] = useState(earningsStatements[0].key)
  const selected =
    earningsStatements.find((statement) => statement.key === selectedKey) ??
    earningsStatements[0]

  return (
    <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,320px)_minmax(0,1fr)]">
      <StatementsList
        selectedKey={selected.key}
        onSelect={(statement) => setSelectedKey(statement.key)}
      />
      <StatementDetail statement={selected} />
    </div>
  )
}
