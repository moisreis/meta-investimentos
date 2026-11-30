/**
 * @summary
 * Renders the Edit UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityEditDialog } from "@/presentation/parts/dialogs/entity-edit"
import type { EntityEditDialogModel } from "@/presentation/parts/hooks/use-entity-edit-dialog.hook"
import { EntityEditToast } from "@/presentation/parts/toasts/entity-edit-toast"
import type { BenchmarkHistoryRow } from "@/presentation/types/benchmark-history-row.types"
import type { BenchmarkRow } from "@/presentation/types/benchmark-row.types"

import { EditBenchmarkHistoryForm } from "../forms/edit"
import {
  BENCHMARK_HISTORY_DIALOG,
  BENCHMARK_HISTORY_FORM,
} from "../settings/labels.settings"

export interface BenchmarkHistoryEditDialogProps {
  dialog: EntityEditDialogModel<BenchmarkHistoryRow>
  benchmarks: BenchmarkRow[]
}

/**
 * @summary
 * Renders the edit rate dialog flow.
 *
 * @remarks
 * Composes the shared edit dialog with the edit form seeded from
 * the target row, and the edit result toast. The indices come
 * from the list itself, so re-opening a row for an edit costs no
 * extra query.
 *
 * @param props - Props of the edit rate dialog.
 *
 * @returns The edit rate dialog flow.
 */
function BenchmarkHistoryEditDialog({
  dialog,
  benchmarks,
}: BenchmarkHistoryEditDialogProps) {
  return (
    <>
      <EntityEditDialog
        open={dialog.open}
        onOpenChange={dialog.setOpen}
        title={BENCHMARK_HISTORY_DIALOG.EDIT_TITLE}
        description={BENCHMARK_HISTORY_DIALOG.EDIT_DESCRIPTION}
      >
        {dialog.target ? (
          <EditBenchmarkHistoryForm
            entry={dialog.target}
            benchmarks={benchmarks}
            onStatusChange={dialog.handleStatusChange}
          />
        ) : null}
      </EntityEditDialog>

      <EntityEditToast
        status={dialog.status}
        errorMessage={dialog.errorMessage}
        successTitle={
          BENCHMARK_HISTORY_FORM.UPDATE_SUCCESS_TITLE
        }
        successDescription={
          BENCHMARK_HISTORY_FORM.UPDATE_SUCCESS_DESCRIPTION
        }
        errorTitle={BENCHMARK_HISTORY_FORM.UPDATE_ERROR_TITLE}
      />
    </>
  )
}

export { BenchmarkHistoryEditDialog }
