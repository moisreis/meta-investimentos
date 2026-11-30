/**
 * @summary
 * Renders the Add Another UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityAddAnotherDialog } from "@/presentation/parts/dialogs/entity-add-another"
import { BANK_ACCOUNT_DIALOG } from "@/presentation/routes/bank-account/settings/labels.settings"

export interface BankAccountAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the bank account add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the bank account copy
 * and the back/add-another handlers.
 *
 * @param props - Props of the add-another dialog.
 *
 * @returns The bank account add-another prompt dialog.
 */
function BankAccountAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: BankAccountAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={BANK_ACCOUNT_DIALOG.ADD_ANOTHER_TITLE}
      description={BANK_ACCOUNT_DIALOG.ADD_ANOTHER_DESCRIPTION}
      backLabel={BANK_ACCOUNT_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={
        BANK_ACCOUNT_DIALOG.ADD_ANOTHER_ANOTHER_LABEL
      }
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { BankAccountAddAnotherDialog }
