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
import { APPLICATION_DIALOG } from "@/presentation/routes/application/settings/labels.settings"

export interface ApplicationAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the application add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the application copy
 * and the back/add-another handlers.
 *
 * @param props - Props of the application add-another
 * dialog.
 *
 * @returns The application add-another prompt dialog.
 */
function ApplicationAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: ApplicationAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={APPLICATION_DIALOG.ADD_ANOTHER_TITLE}
      description={APPLICATION_DIALOG.ADD_ANOTHER_DESCRIPTION}
      backLabel={APPLICATION_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={APPLICATION_DIALOG.ADD_ANOTHER_ANOTHER_LABEL}
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { ApplicationAddAnotherDialog }
