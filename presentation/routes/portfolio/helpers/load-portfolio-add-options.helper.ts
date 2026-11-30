/**
 * @summary
 * Provides the Load Portfolio Add Options helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { LogError } from "@/lib/log/logger"

import {
  type ApplicationAddOptions,
  EMPTY_APPLICATION_ADD_OPTIONS,
} from "@/presentation/routes/application/types/application-add.types"
import {
  type WithdrawalAddOptions,
  EMPTY_WITHDRAWAL_ADD_OPTIONS,
} from "@/presentation/routes/withdrawal/types/withdrawal-add.types"

import { LoadPortfolioApplicationOptions } from "./load-portfolio-application-options.helper"
import { LoadPortfolioWithdrawalOptions } from "./load-portfolio-withdrawal-options.helper"

/**
 * @summary
 * Resolves the option registries of the add flows of the
 * portfolio detail screen.
 *
 * @remarks
 * Loads the funds of the add application flow and the positions
 * of the add withdrawal flow in parallel. A failure here
 * degrades to the empty option registries instead of failing the
 * whole screen, so the summary stays visible and the add dialogs
 * explain the missing options through their own empty copy.
 *
 * @param portfolioId - The portfolio whose positions are
 * offered.
 *
 * @returns The application and withdrawal add options.
 */
export async function LoadPortfolioAddOptions(
  portfolioId: string
): Promise<[ApplicationAddOptions, WithdrawalAddOptions]> {
  try {
    const [APPLICATION_OPTIONS, WITHDRAWAL_OPTIONS] =
      await Promise.all([
        LoadPortfolioApplicationOptions(),
        LoadPortfolioWithdrawalOptions(portfolioId),
      ])

    return [APPLICATION_OPTIONS, WITHDRAWAL_OPTIONS]
  } catch (cause) {
    LogError(
      "LoadPortfolioAddOptions",
      "failed to resolve the add flow options.",
      cause
    )
    return [
      EMPTY_APPLICATION_ADD_OPTIONS,
      EMPTY_WITHDRAWAL_ADD_OPTIONS,
    ]
  }
}
