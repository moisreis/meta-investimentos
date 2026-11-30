/**
 * @summary
 * Renders the shared searchable entity combobox.
 *
 * @remarks
 * Forms pass the label copy they own; the shared part only wires
 * the controlled field to the generic combobox. That keeps the
 * picker markup in one place while each route keeps its own
 * wording.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityCombobox } from "@/presentation/parts/components/entity-combobox"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

interface SharedEntityComboboxProps {
  id: string
  name: string
  value: string
  onValueChange: (value: string) => void
  placeholder: string
  emptyLabel: string
  items: readonly EntityComboboxItem[]
  required?: boolean
  disabled?: boolean
  clearable?: boolean
  "aria-invalid"?: boolean | "true" | "false"
}

function SharedEntityCombobox({
  id,
  name,
  value,
  onValueChange,
  placeholder,
  emptyLabel,
  items,
  required,
  disabled,
  clearable,
  "aria-invalid": ariaInvalid,
}: SharedEntityComboboxProps) {
  return (
    <EntityCombobox
      id={id}
      name={name}
      value={value}
      onValueChange={onValueChange}
      placeholder={placeholder}
      items={items}
      required={required}
      disabled={disabled}
      clearable={clearable}
      emptyLabel={emptyLabel}
      aria-invalid={ariaInvalid}
    />
  )
}

export { SharedEntityCombobox }
