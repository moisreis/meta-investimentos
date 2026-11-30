/**
 * @summary
 * Renders the Statement Generate Report Button UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { IconFileText } from "@tabler/icons-react"
import type { JSX } from "react"

import { EntityDatatableGhostButton } from "@/presentation/parts/components/entity-datatable-ghost-button"

import { STATEMENT_DATATABLE } from "../settings/labels.settings"

export interface StatementGenerateReportButtonProps {
  onClick?: () => void
}

/**
 * @summary
 * Renders the statement generate-report action button.
 *
 * @remarks
 * Replaces the add-item button of the shared datatable kit,
 * since statements are generated instead of created by hand.
 * Ghost styled with the report icon and the generation copy,
 * matching the calculate button that sits beside it.
 *
 * @param props - The click handler.
 *
 * @returns The generate-report button.
 */
function StatementGenerateReportButton(
  props: StatementGenerateReportButtonProps
): JSX.Element {
  const { onClick } = props

  return (
    <EntityDatatableGhostButton
      icon={IconFileText}
      label={STATEMENT_DATATABLE.GENERATE_REPORT_LABEL}
      onClick={onClick}
    />
  )
}

export { StatementGenerateReportButton }
