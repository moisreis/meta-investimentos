/**
 * @summary
 * Renders the Confirm Delete UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityConfirmDeleteDialog } from "@/presentation/parts/dialogs/entity-confirm-delete"
import { EntityDeleteToast } from "@/presentation/parts/toasts/entity-delete-toast"
import { usePortfolioRowActions } from "@/presentation/routes/portfolio/hooks/use-portfolio-row-actions.hook"
import { FormatDeletePortfolioDescription } from "@/presentation/routes/portfolio/helpers/format-portfolio-copy.helper"
import { PORTFOLIO_DATATABLE } from "@/presentation/routes/portfolio/settings/labels.settings"

export interface PortfolioConfirmDeleteDialogProps {
  dialog: ReturnType<typeof usePortfolioRowActions>
}

/**
 * @summary
 * Renders the portfolio confirm-delete dialog flow.
 *
 * @remarks
 * Composes the shared confirm-delete dialog with the portfolio
 * copy and the delete result toast. The title and description
 * come from the datatable settings.
 *
 * @param props - Props of the confirm-delete dialog.
 *
 * @returns The portfolio confirm-delete dialog flow.
 */
function PortfolioConfirmDeleteDialog({
  dialog,
}: PortfolioConfirmDeleteDialogProps) {
  return (
    <>
      <EntityConfirmDeleteDialog
        open={dialog.deleteOpen}
        onOpenChange={dialog.setDeleteOpen}
        title={PORTFOLIO_DATATABLE.DELETE_TITLE}
        description={
          dialog.deleteTarget
            ? FormatDeletePortfolioDescription(
                dialog.deleteTarget.name
              )
            : ""
        }
        confirmLabel={PORTFOLIO_DATATABLE.DELETE_CONFIRM_LABEL}
        cancelLabel={PORTFOLIO_DATATABLE.DELETE_CANCEL_LABEL}
        pending={dialog.deletePending}
        onConfirm={dialog.handleConfirmDelete}
      />

      <EntityDeleteToast
        status={dialog.deleteStatus}
        errorMessage={dialog.deleteError}
        successTitle={PORTFOLIO_DATATABLE.DELETE_SUCCESS_TITLE}
        successDescription={
          PORTFOLIO_DATATABLE.DELETE_SUCCESS_DESCRIPTION
        }
        errorTitle={PORTFOLIO_DATATABLE.DELETE_ERROR_TITLE}
      />
    </>
  )
}

export { PortfolioConfirmDeleteDialog }
