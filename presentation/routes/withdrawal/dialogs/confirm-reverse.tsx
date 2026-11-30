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
import { FormatReverseWithdrawalDescription } from "@/presentation/routes/withdrawal/helpers/format-withdrawal-copy.helper"
import { useWithdrawalRowActions } from "@/presentation/routes/withdrawal/hooks/use-withdrawal-row-actions.hook"
import { WITHDRAWAL_DATATABLE } from "@/presentation/routes/withdrawal/settings/labels.settings"

import type { WithdrawalLookups } from "../types/withdrawal-list.types"

export interface WithdrawalConfirmReverseDialogProps {
  dialog: ReturnType<typeof useWithdrawalRowActions>
  lookups: WithdrawalLookups
}

/**
 * @summary
 * Renders the withdrawal confirm-reverse dialog flow.
 *
 * @remarks
 * Resolves the target lookup into a description and supplies the
 * withdrawal copy to the shared dialog flow.
 *
 * @returns The withdrawal confirm-reverse dialog flow.
 */
function WithdrawalConfirmReverseDialog({
  dialog,
  lookups,
}: WithdrawalConfirmReverseDialogProps) {
  const TARGET = dialog.reverseTarget
  const LOOKUP = TARGET ? lookups.rows[TARGET.id] : null
  const description = LOOKUP
    ? FormatReverseWithdrawalDescription(
        FormatPositionLookup(LOOKUP)
      )
    : ""

  return (
    <SharedConfirmReverseFlow
      dialog={dialog}
      description={description}
      title={WITHDRAWAL_DATATABLE.REVERSE_TITLE}
      confirmLabel={WITHDRAWAL_DATATABLE.REVERSE_CONFIRM_LABEL}
      cancelLabel={WITHDRAWAL_DATATABLE.REVERSE_CANCEL_LABEL}
      successTitle={WITHDRAWAL_DATATABLE.REVERSE_SUCCESS_TITLE}
      successDescription={
        WITHDRAWAL_DATATABLE.REVERSE_SUCCESS_DESCRIPTION
      }
      errorTitle={WITHDRAWAL_DATATABLE.REVERSE_ERROR_TITLE}
    />
  )
}

export { WithdrawalConfirmReverseDialog }
