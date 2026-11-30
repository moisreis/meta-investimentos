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
import { USER_DIALOG } from "@/presentation/routes/user/settings/labels.settings"

export interface UserAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the user add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the user copy and the
 * back/add-another handlers.
 *
 * @param props - Props of the user add-another dialog.
 *
 * @returns The user add-another prompt dialog.
 */
function UserAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: UserAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={USER_DIALOG.ADD_ANOTHER_TITLE}
      description={USER_DIALOG.ADD_ANOTHER_DESCRIPTION}
      backLabel={USER_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={USER_DIALOG.ADD_ANOTHER_ANOTHER_LABEL}
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { UserAddAnotherDialog }
