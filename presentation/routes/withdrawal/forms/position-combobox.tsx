/**
 * @summary
 * Renders the Position Combobox UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { SharedEntityCombobox } from "@/presentation/parts/forms/shared-entity-combobox"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

interface PositionComboboxProps {
  id: string
  name: string
  value: string
  onValueChange: (value: string) => void
  placeholder: string
  items: readonly EntityComboboxItem[]
  emptyLabel: string
  required?: boolean
  disabled?: boolean
  clearable?: boolean
  "aria-invalid"?: boolean | "true" | "false"
}

/**
 * @summary
 * Renders the position picker of the add withdrawal form.
 *
 * @remarks
 * Forwards the controlled props and the route-supplied empty
 * label to the shared combobox.
 */
function PositionCombobox(props: PositionComboboxProps) {
  return <SharedEntityCombobox {...props} />
}

export { PositionCombobox }
