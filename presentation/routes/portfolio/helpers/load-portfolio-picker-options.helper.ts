/**
 * @summary
 * Provides the Load Portfolio Picker Options helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { LogError } from "@/lib/log/logger"

import { LoadSessionPortfolios } from "./load-session-portfolios.helper"

import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

/**
 * @summary
 * Resolves the portfolios offered by the dialogs the detail
 * screen borrows from other routes.
 *
 * @remarks
 * The calculate performance and the generate report dialogs
 * preselect the portfolio of the screen, so the list they start
 * from is the registry of the session user rather than the
 * single portfolio of the route. A failure here degrades to an
 * empty list instead of failing the whole screen, so the two
 * pickers lose their options and the extrato stays.
 *
 * @returns The portfolios of the session user.
 */
export async function LoadPortfolioPickerOptions(): Promise<
  PortfolioRow[]
> {
  try {
    const BUNDLE = await LoadSessionPortfolios()
    const PORTFOLIOS = BUNDLE === null ? [] : BUNDLE.portfolios

    return PORTFOLIOS
  } catch (cause) {
    LogError(
      "LoadPortfolioPickerOptions",
      "failed to resolve the session portfolios.",
      cause
    )
    return []
  }
}
