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
import { NORM_DIALOG } from "@/presentation/routes/norm/settings/labels.settings"

export interface NormAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the norm add-another prompt dialog.
 *
 * @remarks
 * Wires the shared add-another dialog with the norm copy and the
 * back/add-another handlers.
 *
 * @param props - Props of the norm add-another dialog.
 *
 * @returns The norm add-another prompt dialog.
 */
function NormAddAnotherDialog({
  open,
  onOpenChange,
  onBack,
  onAddAnother,
}: NormAddAnotherDialogProps) {
  return (
    <EntityAddAnotherDialog
      open={open}
      onOpenChange={onOpenChange}
      title={NORM_DIALOG.ADD_ANOTHER_TITLE}
      description={NORM_DIALOG.ADD_ANOTHER_DESCRIPTION}
      backLabel={NORM_DIALOG.ADD_ANOTHER_BACK_LABEL}
      anotherLabel={NORM_DIALOG.ADD_ANOTHER_ANOTHER_LABEL}
      onBack={onBack}
      onAddAnother={onAddAnother}
    />
  )
}

export { NormAddAnotherDialog }
