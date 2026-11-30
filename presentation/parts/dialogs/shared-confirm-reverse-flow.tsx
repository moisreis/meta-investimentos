/**
 * @summary
 * Renders the shared confirm-reverse dialog flow.
 *
 * @remarks
 * The dialog and its result toast are the same for every
 * reversible movement. The route supplies the copy and the
 * resolved description, while the row-action hook supplies the
 * state and the confirm handler.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityConfirmReverseDialog } from "@/presentation/parts/dialogs/entity-confirm-reverse"
import { EntityReverseToast } from "@/presentation/parts/toasts/entity-reverse-toast"
import type { ReverseDialogState } from "@/presentation/types/reverse-dialog.types"

interface SharedConfirmReverseFlowProps {
  dialog: ReverseDialogState
  description: string
  title: string
  confirmLabel: string
  cancelLabel: string
  successTitle: string
  successDescription: string
  errorTitle: string
}

function SharedConfirmReverseFlow({
  dialog,
  description,
  title,
  confirmLabel,
  cancelLabel,
  successTitle,
  successDescription,
  errorTitle,
}: SharedConfirmReverseFlowProps) {
  return (
    <>
      <EntityConfirmReverseDialog
        open={dialog.reverseOpen}
        onOpenChange={dialog.setReverseOpen}
        title={title}
        description={description}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        pending={dialog.reversePending}
        onConfirm={dialog.handleConfirmReverse}
      />

      <EntityReverseToast
        status={dialog.reverseStatus}
        errorMessage={dialog.reverseError}
        successTitle={successTitle}
        successDescription={successDescription}
        errorTitle={errorTitle}
      />
    </>
  )
}

export { SharedConfirmReverseFlow }
