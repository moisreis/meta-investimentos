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
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

interface PortfolioDatatableTableProps {
  table: EntityTable<PortfolioRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean
  onBulkDelete: (items: PortfolioRow[]) => void | Promise<void>
}

/**
 * @summary
 * Renders the portfolio datatable.
 *
 * @remarks
 * Composes the shared entity datatable with the bulk delete
 * flow. The row dialogs render at the list page level above this
 * component.
 *
 * @param props - The table and its bulk delete callback.
 *
 * @returns The portfolio datatable.
 */
function PortfolioDatatableTable({
  table,
  pending,
  onBulkDelete,
}: PortfolioDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { PortfolioDatatableTable }
