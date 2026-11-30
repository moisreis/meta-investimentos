/**
 * @summary
 * Renders the Entity Datatable Toolbar Separator UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { JSX } from "react"

export interface EntityDatatableToolbarSeparatorProps {
  className?: string
}

export function EntityDatatableToolbarSeparator(
  props: EntityDatatableToolbarSeparatorProps
): JSX.Element {
  const { className } = props

  return <div className={className ?? "h-5 w-px bg-border"} />
}
