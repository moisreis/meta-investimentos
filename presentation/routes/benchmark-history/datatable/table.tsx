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
import type { BenchmarkHistoryRow } from "@/presentation/types/benchmark-history-row.types"

interface BenchmarkHistoryDatatableTableProps {
  table: EntityTable<BenchmarkHistoryRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean

  onBulkDelete?: (
    items: BenchmarkHistoryRow[]
  ) => void | Promise<void>
}

/**
 * @summary
 * Renders the benchmark history datatable.
 *
 * @remarks
 * Composes the shared entity datatable with selection and bulk
 * delete flows enabled. A rate is corrected through its row
 * menu, so the table carries the actions column alongside the
 * three data columns.
 *
 * @param props - The table instance.
 *
 * @returns The benchmark history datatable.
 */
function BenchmarkHistoryDatatableTable({
  table,
  pending,
  onBulkDelete,
}: BenchmarkHistoryDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { BenchmarkHistoryDatatableTable }
