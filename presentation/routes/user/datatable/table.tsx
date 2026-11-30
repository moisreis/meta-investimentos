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
import type { UserRow } from "@/presentation/types/user-row.types"

interface UserDatatableTableProps {
  table: EntityTable<UserRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean
  onBulkDelete: (items: UserRow[]) => void | Promise<void>
}

/**
 * @summary
 * Renders the user datatable.
 *
 * @remarks
 * Composes the shared entity datatable with the bulk delete
 * flow. The row dialogs render at the list page level above this
 * component.
 *
 * @param props - The table and its bulk delete callback.
 *
 * @returns The user datatable.
 */
function UserDatatableTable({
  table,
  pending,
  onBulkDelete,
}: UserDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { UserDatatableTable }
