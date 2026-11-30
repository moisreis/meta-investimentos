/**
 * @summary
 * Renders the Toolbar UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityDatatableToolbar } from "@/presentation/parts/components/entity-datatable-toolbar"

import { QuotaImportButton } from "../components/quota-import-button"

interface QuotaDatatableToolbarProps {
  onImport: () => void
  filters?: React.ReactNode
}

/**
 * @summary
 * Renders the quota datatable toolbar.
 *
 * @remarks
 * Composes the shared datatable toolbar with the import button
 * on the actions slot, replacing the add-item button since
 * quotas are imported instead of created.
 *
 * @param props - The toolbar callbacks and slots.
 *
 * @returns The quota datatable toolbar.
 */
function QuotaDatatableToolbar({
  onImport,
  filters,
}: QuotaDatatableToolbarProps) {
  return (
    <EntityDatatableToolbar
      filters={filters}
      actions={<QuotaImportButton onClick={onImport} />}
    />
  )
}

export { QuotaDatatableToolbar }
