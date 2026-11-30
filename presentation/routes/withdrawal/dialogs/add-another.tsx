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
import { WITHDRAWAL_DIALOG } from "@/presentation/routes/withdrawal/settings/labels.settings"

export interface WithdrawalAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the withdrawal add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the withdrawal copy
 * and the back/add-another handlers.
 *
 * @param props - Props of the withdrawal add-another
 * dialog.
 *
 * @returns The withdrawal add-another prompt dialog.
 */
function WithdrawalAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: WithdrawalAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={WITHDRAWAL_DIALOG.ADD_ANOTHER_TITLE}
      description={WITHDRAWAL_DIALOG.ADD_ANOTHER_DESCRIPTION}
      backLabel={WITHDRAWAL_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={WITHDRAWAL_DIALOG.ADD_ANOTHER_ANOTHER_LABEL}
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { WithdrawalAddAnotherDialog }
