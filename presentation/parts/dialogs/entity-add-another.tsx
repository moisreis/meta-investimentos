/**
 * @summary
 * Renders the Entity Add Another UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { IconArrowLeft, IconPlus } from "@tabler/icons-react"

import { Button } from "@/presentation/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/presentation/ui/dialog"

export interface EntityAddAnotherDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description: string
  backLabel: string
  anotherLabel: string
  onBack: () => void
  onAddAnother: () => void
}

/**
 * @summary
 * Renders the prompt shown after an entity is added.
 *
 * @remarks
 * Asks the user whether to go back to the datatable or add
 * another instance. Routes supply the copy and the handlers
 * through props.
 *
 * @param props - Props of the add-another prompt dialog.
 *
 * @returns The add-another prompt dialog.
 *
 * @example
 * <EntityAddAnotherDialog open={open}
 *   onOpenChange={setOpen} title="Adicionar outra?"
 *   description="A carteira foi criada com sucesso."
 *   backLabel="Voltar para a tabela"
 *   anotherLabel="Adicionar outra"
 *   onBack={handleBack}
 *   onAddAnother={handleAddAnother} />
 */
function EntityAddAnotherDialog({
  open,
  onOpenChange,
  title,
  description,
  backLabel,
  anotherLabel,
  onBack,
  onAddAnother,
}: EntityAddAnotherDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button variant="outline" onClick={onBack}>
            <IconArrowLeft />
            {backLabel}
          </Button>
          <Button onClick={onAddAnother}>
            <IconPlus />
            {anotherLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { EntityAddAnotherDialog }
