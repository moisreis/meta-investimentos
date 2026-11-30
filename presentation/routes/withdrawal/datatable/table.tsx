/**
 * @summary
 * Renders the Table UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityDatatable } from "@/presentation/parts/datatable/layout/entity-datatable"
import type { EntityTable } from "@/presentation/parts/datatable/settings/entity-table-features.settings"
import type { WithdrawalRow } from "@/presentation/types/withdrawal-row.types"

interface WithdrawalDatatableTableProps {
  table: EntityTable<WithdrawalRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean

  onBulkDelete?: (items: WithdrawalRow[]) => void | Promise<void>
}

/**
 * @summary
 * Renders the withdrawal datatable.
 *
 * @remarks
 * Composes the shared entity datatable with selection and bulk
 * delete flows enabled.
 *
 * @param props - The shared table instance.
 *
 * @returns The withdrawal datatable.
 */
function WithdrawalDatatableTable({
  table,
  pending,
  onBulkDelete,
}: WithdrawalDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { WithdrawalDatatableTable }
