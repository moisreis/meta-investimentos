/**
 * @summary
 * Renders the Add UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityAddDialog } from "@/presentation/parts/dialogs/entity-add"
import { EntityAddToast } from "@/presentation/parts/toasts/entity-add-toast"
import type { EntityAddDialogModel } from "@/presentation/parts/hooks/use-entity-add-dialog.hook"
import { AddApplicationForm } from "@/presentation/routes/application/forms/add"
import {
  APPLICATION_DIALOG,
  APPLICATION_FORM,
} from "@/presentation/routes/application/settings/labels.settings"

import type { ApplicationAddOptions } from "../types/application-add.types"
import { ApplicationAddAnotherDialog } from "./add-another"

export interface ApplicationAddDialogProps {
  dialog: EntityAddDialogModel
  options: ApplicationAddOptions
  defaultPortfolioId?: string
  lockedPortfolioId?: string
}

/**
 * @summary
 * Renders the application add dialog flow.
 *
 * @remarks
 * Composes the shared add dialog with the add form and the
 * add-another prompt. On success the add-another prompt opens so
 * the user can go back to the screen or add another application.
 * The result toast fires on both outcomes.
 *
 * @param props - Props of the application add dialog.
 *
 * @returns The application add dialog flow.
 */
function ApplicationAddDialog({
  dialog,
  options,
  defaultPortfolioId,
  lockedPortfolioId,
}: ApplicationAddDialogProps) {
  return (
    <>
      <EntityAddDialog
        open={dialog.open}
        onOpenChange={dialog.setOpen}
        title={APPLICATION_DIALOG.ADD_TITLE}
        description={
          lockedPortfolioId
            ? APPLICATION_DIALOG.ADD_DESCRIPTION_LOCKED
            : APPLICATION_DIALOG.ADD_DESCRIPTION
        }
      >
        <AddApplicationForm
          key={dialog.formKey}
          options={options}
          defaultPortfolioId={defaultPortfolioId}
          lockedPortfolioId={lockedPortfolioId}
          onStatusChange={dialog.handleStatusChange}
        />
      </EntityAddDialog>

      <ApplicationAddAnotherDialog
        open={dialog.anotherOpen}
        onOpenChange={dialog.handleBackToTable}
        onBack={dialog.handleBackToTable}
        onAddAnother={dialog.handleAddAnother}
      />

      <EntityAddToast
        status={dialog.status}
        errorMessage={dialog.errorMessage}
        successTitle={APPLICATION_FORM.CREATE_SUCCESS_TITLE}
        successDescription={
          APPLICATION_FORM.CREATE_SUCCESS_DESCRIPTION
        }
        errorTitle={APPLICATION_FORM.ERROR_TITLE}
      />
    </>
  )
}

export { ApplicationAddDialog }
