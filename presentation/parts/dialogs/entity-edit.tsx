/**
 * @summary
 * Renders the Entity Edit UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/presentation/ui/dialog"

export interface EntityEditDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: React.ReactNode
}

/**
 * @summary
 * Renders the dialog that hosts an entity edit form.
 *
 * @remarks
 * Props-driven wrapper around the dialog UI primitives. Shows
 * the given title, an optional description and the form passed
 * as children. Stays generic so every route can compose its own
 * edit form inside it.
 *
 * @param props - Props of the entity edit dialog.
 *
 * @returns The edit dialog with the given form.
 *
 * @example
 * <EntityEditDialog open={open} onOpenChange={setOpen}
 *   title="Editar carteira">
 *   <EditPortfolioForm portfolio={portfolio} />
 * </EntityEditDialog>
 */
function EntityEditDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: EntityEditDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? (
            <DialogDescription>{description}</DialogDescription>
          ) : null}
        </DialogHeader>
        {children}
      </DialogContent>
    </Dialog>
  )
}

export { EntityEditDialog }
