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
import type { QuotaRow } from "@/presentation/types/quota-row.types"

interface QuotaDatatableTableProps {
  table: EntityTable<QuotaRow>
  /** Renders placeholder rows until the rows resolve. */
  pending?: boolean
}

/**
 * @summary
 * Renders the quota datatable.
 *
 * @remarks
 * Composes the shared entity datatable without a bulk delete
 * flow, since the quota list is read-only.
 *
 * @param props - The shared table instance.
 *
 * @returns The quota datatable.
 */
function QuotaDatatableTable({
  table,
  pending,
}: QuotaDatatableTableProps) {
  return <EntityDatatable table={table} pending={pending} />
}

export { QuotaDatatableTable }
