/**
 * @summary
 * Renders the Entity Table Selectable Cell UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { Checkbox } from "@/presentation/ui/checkbox"

export interface EntityTableSelectableCellProps {
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  label: string
}

/**
 * @summary
 * Renders the selection checkbox for a single table row.
 *
 * @remarks
 * Presentational only: the checked state and the change callback
 * come from the selection column definition.
 *
 * @param props - The checked state, callback and label.
 *
 * @returns The row checkbox element.
 */
function EntityTableSelectableCell({
  checked,
  onCheckedChange,
  label,
}: EntityTableSelectableCellProps) {
  return (
    <Checkbox
      checked={checked}
      onCheckedChange={(value) => onCheckedChange(!!value)}
      aria-label={label}
      className="mx-auto"
    />
  )
}

export { EntityTableSelectableCell }
