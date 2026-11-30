/**
 * @summary
 * Provides the Use Position Activity Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import {
  useSharedActivityRowActions,
  type SharedActivityRowActionsModel,
} from "@/presentation/parts/hooks/use-shared-activity-row-actions.hook"
import { reverseApplicationAction } from "@/presentation/routes/application/actions/reverse-application.action"
import { reverseWithdrawalAction } from "@/presentation/routes/withdrawal/actions/reverse-withdrawal.action"

export type PositionActivityRowActionsModel =
  SharedActivityRowActionsModel

/**
 * @summary
 * Manages the reverse row action for position activity.
 *
 * @remarks
 * Supplies the position route's reverse actions to the shared
 * activity hook, which owns the confirmation and toast state.
 *
 * @returns The row actions and the dialog state.
 */
export function usePositionActivityRowActions(): PositionActivityRowActionsModel {
  return useSharedActivityRowActions({
    reverseApplication: reverseApplicationAction,
    reverseWithdrawal: reverseWithdrawalAction,
  })
}
