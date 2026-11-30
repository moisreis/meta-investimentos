/**
 * @summary
 * Renders the Add Withdrawal Button UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityDatatableAddItemButton } from "@/presentation/parts/components/entity-datatable-add-item-button"
import { useEntityAddDialog } from "@/presentation/parts/hooks/use-entity-add-dialog.hook"
import { WithdrawalAddDialog } from "@/presentation/routes/withdrawal/dialogs/add"
import { WITHDRAWAL_ADD_BUTTON } from "@/presentation/routes/withdrawal/settings/labels.settings"

import type { WithdrawalAddOptions } from "../types/withdrawal-add.types"

export interface AddWithdrawalButtonProps {
  portfolioId: string
  options: WithdrawalAddOptions
}

/**
 * @summary
 * Renders the entry point of the add withdrawal flow.
 *
 * @remarks
 * Owns the withdrawal add dialog flow and renders the toolbar
 * button that opens it. The button is never disabled: when the
 * portfolio holds no position yet the combobox reports it
 * through its own empty copy.
 *
 * @param props - Props of the add withdrawal button.
 *
 * @returns The add withdrawal button and its dialog.
 *
 * @example
 * <AddWithdrawalButton
 *   portfolioId={PORTFOLIO_ID}
 *   options={WITHDRAWAL_OPTIONS}
 * />
 */
function AddWithdrawalButton({
  portfolioId,
  options,
}: AddWithdrawalButtonProps) {
  const dialog = useEntityAddDialog()

  return (
    <>
      <EntityDatatableAddItemButton
        label={WITHDRAWAL_ADD_BUTTON}
        onClick={dialog.handleOpen}
      />

      <WithdrawalAddDialog
        dialog={dialog}
        options={options}
        lockedPortfolioId={portfolioId}
      />
    </>
  )
}

export { AddWithdrawalButton }
