/**
 * @summary
 * Period returns resolved for a portfolio.
 *
 * @remarks
 * The calendar-year, calendar-month and selected-window returns
 * of the chosen portfolio, as chained decimal strings. The shape
 * itself is shared with the position overview.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PeriodReturns } from "@/presentation/types/period-returns.types"

// A portfolio uses the shared period returns shape unchanged.
type PortfolioPeriodReturns = PeriodReturns

export { type PortfolioPeriodReturns }
