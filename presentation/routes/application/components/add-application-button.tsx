/**
 * @summary
 * Renders the Add Application Button UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityDatatableAddItemButton } from "@/presentation/parts/components/entity-datatable-add-item-button"
import { useEntityAddDialog } from "@/presentation/parts/hooks/use-entity-add-dialog.hook"
import { ApplicationAddDialog } from "@/presentation/routes/application/dialogs/add"
import { APPLICATION_ADD_BUTTON } from "@/presentation/routes/application/settings/labels.settings"

import type { ApplicationAddOptions } from "../types/application-add.types"

export interface AddApplicationButtonProps {
  portfolioId: string
  options: ApplicationAddOptions
}

/**
 * @summary
 * Renders the entry point of the add application flow.
 *
 * @remarks
 * Owns the application add dialog flow and renders the toolbar
 * button that opens it. The button is never disabled: a
 * portfolio that does not hold the chosen fund yet simply opens
 * its position on submit.
 *
 * @param props - Props of the add application button.
 *
 * @returns The add application button and its dialog.
 *
 * @example
 * <AddApplicationButton
 *   portfolioId={PORTFOLIO_ID}
 *   options={APPLICATION_OPTIONS}
 * />
 */
function AddApplicationButton({
  portfolioId,
  options,
}: AddApplicationButtonProps) {
  const dialog = useEntityAddDialog()

  return (
    <>
      <EntityDatatableAddItemButton
        label={APPLICATION_ADD_BUTTON}
        onClick={dialog.handleOpen}
      />

      <ApplicationAddDialog
        dialog={dialog}
        options={options}
        lockedPortfolioId={portfolioId}
      />
    </>
  )
}

export { AddApplicationButton }
