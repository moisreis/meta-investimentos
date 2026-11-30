/**
 * @summary
 * Renders the Portfolio Combobox UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { SharedEntityCombobox } from "@/presentation/parts/forms/shared-entity-combobox"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

import { WITHDRAWAL_FORM } from "../settings/labels.settings"

interface WithdrawalPortfolioComboboxProps {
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
 * Renders the portfolio picker of the add withdrawal form.
 *
 * @remarks
 * Supplies the route's empty label to the shared combobox and
 * forwards the controlled field props unchanged.
 */
function WithdrawalPortfolioCombobox(
  props: WithdrawalPortfolioComboboxProps
) {
  return (
    <SharedEntityCombobox
      {...props}
      emptyLabel={WITHDRAWAL_FORM.SEARCH_EMPTY_PORTFOLIO}
    />
  )
}

export { WithdrawalPortfolioCombobox }
