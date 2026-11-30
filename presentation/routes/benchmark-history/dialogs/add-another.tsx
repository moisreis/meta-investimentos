/**
 * @summary
 * Renders the Add Another UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityAddAnotherDialog } from "@/presentation/parts/dialogs/entity-add-another"

import { BENCHMARK_HISTORY_DIALOG } from "../settings/labels.settings"

export interface BenchmarkHistoryAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the record rate add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the history copy and
 * the back/add-another handlers.
 *
 * @param props - Props of the add-another dialog.
 *
 * @returns The record rate add-another prompt dialog.
 */
function BenchmarkHistoryAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: BenchmarkHistoryAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={BENCHMARK_HISTORY_DIALOG.ADD_ANOTHER_TITLE}
      description={
        BENCHMARK_HISTORY_DIALOG.ADD_ANOTHER_DESCRIPTION
      }
      backLabel={BENCHMARK_HISTORY_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={
        BENCHMARK_HISTORY_DIALOG.ADD_ANOTHER_ANOTHER_LABEL
      }
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { BenchmarkHistoryAddAnotherDialog }
