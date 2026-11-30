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
import type { FundRow } from "@/presentation/types/fund-row.types"

interface FundDatatableTableProps {
  table: EntityTable<FundRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean
  onBulkDelete: (items: FundRow[]) => void | Promise<void>
}

/**
 * @summary
 * Renders the fund datatable.
 *
 * @remarks
 * Composes the shared entity datatable with the bulk delete
 * flow. The row dialogs render at the list page level above this
 * component.
 *
 * @param props - The table and its bulk delete callback.
 *
 * @returns The fund datatable.
 */
function FundDatatableTable({
  table,
  pending,
  onBulkDelete,
}: FundDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { FundDatatableTable }
