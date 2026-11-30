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
import type { PortfolioPerformanceRow } from "@/presentation/types/portfolio-performance-row.types"

interface PortfolioPerformanceDatatableTableProps {
  table: EntityTable<PortfolioPerformanceRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean

  onBulkDelete?: (
    items: PortfolioPerformanceRow[]
  ) => void | Promise<void>
}

/**
 * @summary
 * Renders the portfolio performance datatable.
 *
 * @remarks
 * Composes the shared entity datatable with selection and bulk
 * delete flows enabled.
 *
 * @param props - The shared table instance.
 *
 * @returns The portfolio performance datatable.
 */
function PortfolioPerformanceDatatableTable({
  table,
  pending,
  onBulkDelete,
}: PortfolioPerformanceDatatableTableProps) {
  return (
    <EntityDatatable
      table={table}
      onBulkDelete={onBulkDelete}
      pending={pending}
    />
  )
}

export { PortfolioPerformanceDatatableTable }
