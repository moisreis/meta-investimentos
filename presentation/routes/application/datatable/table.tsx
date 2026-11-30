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
import type { ApplicationRow } from "@/presentation/types/application-row.types"

interface ApplicationDatatableTableProps {
  table: EntityTable<ApplicationRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean

  onBulkDelete?: (
    items: ApplicationRow[]
  ) => void | Promise<void>
}

/**
 * @summary
 * Renders the application datatable.
 *
 * @remarks
 * Composes the shared entity datatable with selection and bulk
 * delete flows enabled.
 *
 * @param props - The shared table instance.
 *
 * @returns The application datatable.
 */
function ApplicationDatatableTable({
  table,
  pending,
  onBulkDelete,
}: ApplicationDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { ApplicationDatatableTable }
