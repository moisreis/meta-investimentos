/**
 * @summary
 * Renders the Entity Confirm Reverse UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { Button } from "@/presentation/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/presentation/ui/dialog"

export interface EntityConfirmReverseDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  confirmLabel: string
  cancelLabel: string
  /** Disables the actions while the reversal runs. */
  pending?: boolean
  onConfirm: () => void
}

/**
 * @summary
 * Renders the confirmation dialog for a single-row reverse.
 *
 * @remarks
 * Props-driven confirmation dialog kept generic so every route
 * can supply its own copy through the settings. The confirm
 * action uses the primary button variant, since a reversal is a
 * booking correction and not an erasure, and disables both
 * actions while the reversal is pending.
 *
 * @param props - The dialog state, copy and confirm handler.
 *
 * @returns The confirmation dialog.
 *
 * @example
 * <EntityConfirmReverseDialog open={open}
 *   onOpenChange={setOpen} title="Reverter aplicação"
 *   description="Deseja reverter a aplicação na carteira RF?"
 *   confirmLabel="Reverter" cancelLabel="Cancelar"
 *   onConfirm={handleConfirm} />
 */
function EntityConfirmReverseDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  pending = false,
  onConfirm,
}: EntityConfirmReverseDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            variant="outline"
            disabled={pending}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button
            variant="default"
            disabled={pending}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { EntityConfirmReverseDialog }
