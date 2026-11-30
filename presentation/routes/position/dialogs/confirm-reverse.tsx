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
import { FormatReversePositionActivityDescription } from "@/presentation/routes/position/helpers/format-position-copy.helper"
import { POSITION_ACTIVITY } from "@/presentation/routes/position/settings/labels.settings"

import type { PositionActivityRowActionsModel } from "../hooks/use-position-activity-row-actions.hook"

export interface PositionActivityConfirmReverseDialogProps {
  dialog: PositionActivityRowActionsModel
}

/**
 * @summary
 * Renders the position activity confirm-reverse dialog flow.
 *
 * @remarks
 * Resolves the target fund label into a description and supplies
 * the position activity copy to the shared dialog flow.
 *
 * @returns The position activity confirm-reverse dialog flow.
 */
function PositionActivityConfirmReverseDialog({
  dialog,
}: PositionActivityConfirmReverseDialogProps) {
  const TARGET = dialog.reverseTarget
  const LOOKUP_LABEL = TARGET
    ? FormatPositionLookup({
        fundName: TARGET.fundName,
      })
    : ""
  const description = LOOKUP_LABEL
    ? FormatReversePositionActivityDescription(LOOKUP_LABEL)
    : ""

  return (
    <SharedConfirmReverseFlow
      dialog={dialog}
      description={description}
      title={POSITION_ACTIVITY.REVERSE_TITLE}
      confirmLabel={POSITION_ACTIVITY.REVERSE_CONFIRM_LABEL}
      cancelLabel={POSITION_ACTIVITY.REVERSE_CANCEL_LABEL}
      successTitle={POSITION_ACTIVITY.REVERSE_SUCCESS_TITLE}
      successDescription={
        POSITION_ACTIVITY.REVERSE_SUCCESS_DESCRIPTION
      }
      errorTitle={POSITION_ACTIVITY.REVERSE_ERROR_TITLE}
    />
  )
}

export { PositionActivityConfirmReverseDialog }
