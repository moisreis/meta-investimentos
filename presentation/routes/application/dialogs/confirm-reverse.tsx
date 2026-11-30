/**
 * @summary
 * Renders the Confirm Reverse UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { SharedConfirmReverseFlow } from "@/presentation/parts/dialogs/shared-confirm-reverse-flow"
import { FormatPositionLookup } from "@/presentation/presenters/lookup.presenter"
import { FormatReverseApplicationDescription } from "@/presentation/routes/application/helpers/format-application-copy.helper"
import { useApplicationRowActions } from "@/presentation/routes/application/hooks/use-application-row-actions.hook"
import { APPLICATION_DATATABLE } from "@/presentation/routes/application/settings/labels.settings"

import type { ApplicationLookups } from "../types/application-list.types"

export interface ApplicationConfirmReverseDialogProps {
  dialog: ReturnType<typeof useApplicationRowActions>
  lookups: ApplicationLookups
}

/**
 * @summary
 * Renders the application confirm-reverse dialog flow.
 *
 * @remarks
 * Resolves the target lookup into a description and supplies the
 * application copy to the shared dialog flow.
 *
 * @returns The application confirm-reverse dialog flow.
 */
function ApplicationConfirmReverseDialog({
  dialog,
  lookups,
}: ApplicationConfirmReverseDialogProps) {
  const TARGET = dialog.reverseTarget
  const LOOKUP = TARGET ? lookups.rows[TARGET.id] : null
  const description = LOOKUP
    ? FormatReverseApplicationDescription(
        FormatPositionLookup(LOOKUP)
      )
    : ""

  return (
    <SharedConfirmReverseFlow
      dialog={dialog}
      description={description}
      title={APPLICATION_DATATABLE.REVERSE_TITLE}
      confirmLabel={APPLICATION_DATATABLE.REVERSE_CONFIRM_LABEL}
      cancelLabel={APPLICATION_DATATABLE.REVERSE_CANCEL_LABEL}
      successTitle={APPLICATION_DATATABLE.REVERSE_SUCCESS_TITLE}
      successDescription={
        APPLICATION_DATATABLE.REVERSE_SUCCESS_DESCRIPTION
      }
      errorTitle={APPLICATION_DATATABLE.REVERSE_ERROR_TITLE}
    />
  )
}

export { ApplicationConfirmReverseDialog }
