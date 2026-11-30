/**
 * @summary
 * Renders the Entity Add UI component.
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

export interface EntityAddDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  description?: string
  children: React.ReactNode
}

/**
 * @summary
 * Renders the dialog that hosts an entity add form.
 *
 * @remarks
 * Props-driven wrapper around the dialog UI primitives. Shows
 * the given title, an optional description and the form passed
 * as children. Stays generic so every route can compose its own
 * add form inside it.
 *
 * @param props - Props of the entity add dialog.
 *
 * @returns The add dialog with the given form.
 *
 * @example
 * <EntityAddDialog open={open} onOpenChange={setOpen}
 *   title="Nova carteira">
 *   <AddPortfolioForm />
 * </EntityAddDialog>
 */
function EntityAddDialog({
  open,
  onOpenChange,
  title,
  description,
  children,
}: EntityAddDialogProps) {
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

export { EntityAddDialog }
