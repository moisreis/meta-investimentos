/**
 * @summary
 * Renders the Registry Combobox UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { SharedEntityCombobox } from "@/presentation/parts/forms/shared-entity-combobox"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

import { FUND_FORM } from "../settings/labels.settings"

interface FundRegistryComboboxProps {
  id: string
  name: string
  value: string
  onValueChange: (value: string) => void
  placeholder: string
  items: readonly EntityComboboxItem[]
  required?: boolean
  disabled?: boolean
  clearable?: boolean
  "aria-invalid"?: boolean | "true" | "false"
}

/**
 * @summary
 * Renders the registry pickers of the fund forms.
 *
 * @remarks
 * Supplies the route's empty label to the shared combobox and
 * forwards the controlled field props unchanged.
 */
function FundRegistryCombobox(props: FundRegistryComboboxProps) {
  return (
    <SharedEntityCombobox
      {...props}
      emptyLabel={FUND_FORM.SEARCH_EMPTY}
    />
  )
}

export { FundRegistryCombobox }
