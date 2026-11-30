/**
 * @summary
 * Renders the Toolbar UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityDatatableAddItemButton } from "@/presentation/parts/components/entity-datatable-add-item-button"
import { EntityDatatableToolbar } from "@/presentation/parts/components/entity-datatable-toolbar"

interface ApplicationDatatableToolbarProps {
  onAddItem: () => void
  filters?: React.ReactNode
}

/**
 * @summary
 * Renders the application datatable toolbar.
 *
 * @remarks
 * Composes the shared datatable toolbar with the filter group on
 * the left slot and the add-item button on the right slot. The
 * add-item button opens the application add dialog.
 *
 * @param props - The toolbar slots.
 *
 * @returns The application datatable toolbar.
 */
function ApplicationDatatableToolbar({
  onAddItem,
  filters,
}: ApplicationDatatableToolbarProps) {
  return (
    <EntityDatatableToolbar
      filters={filters}
      actions={
        <EntityDatatableAddItemButton onClick={onAddItem} />
      }
    />
  )
}

export { ApplicationDatatableToolbar }
