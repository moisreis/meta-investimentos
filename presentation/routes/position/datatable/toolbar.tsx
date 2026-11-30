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

interface PositionDatatableToolbarProps {
  filters?: React.ReactNode
}

/**
 * @summary
 * Renders the position datatable toolbar.
 *
 * @remarks
 * Composes the shared datatable toolbar with the filter group on
 * the left slot. The actions slot stays empty, since positions
 * are created inside the portfolio screens instead of through
 * this registry.
 *
 * @param props - The toolbar slots.
 *
 * @returns The position datatable toolbar.
 */
function PositionDatatableToolbar({
  filters,
}: PositionDatatableToolbarProps) {
  return <EntityDatatableToolbar filters={filters} />
}

export { PositionDatatableToolbar }
