/**
 * @summary
 * Provides the Use Portfolio Activity Row Actions hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { reverseApplicationAction } from "@/presentation/routes/application/actions/reverse-application.action"
import {
  useSharedActivityRowActions,
  type SharedActivityRowActionsModel,
} from "@/presentation/parts/hooks/use-shared-activity-row-actions.hook"
import { reverseWithdrawalAction } from "@/presentation/routes/withdrawal/actions/reverse-withdrawal.action"

export type PortfolioActivityRowActionsModel =
  SharedActivityRowActionsModel

/**
 * @summary
 * Manages the reverse row action for portfolio activity.
 *
 * @remarks
 * Supplies the portfolio route's reverse actions to the shared
 * activity hook, which owns the confirmation and toast state.
 *
 * @returns The row actions and the dialog state.
 */
export function usePortfolioActivityRowActions(): PortfolioActivityRowActionsModel {
  return useSharedActivityRowActions({
    reverseApplication: reverseApplicationAction,
    reverseWithdrawal: reverseWithdrawalAction,
  })
}
