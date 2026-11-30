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

import { BANK_ACCOUNT_FORM } from "../settings/labels.settings"

interface BankAccountRegistryComboboxProps {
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
 * Renders the portfolio and bank pickers of the bank account
 * forms.
 *
 * @remarks
 * Supplies the route's empty label to the shared combobox and
 * forwards the controlled field props unchanged.
 */
function BankAccountRegistryCombobox(
  props: BankAccountRegistryComboboxProps
) {
  return (
    <SharedEntityCombobox
      {...props}
      emptyLabel={BANK_ACCOUNT_FORM.SEARCH_EMPTY}
    />
  )
}

export { BankAccountRegistryCombobox }
