/**
 * @summary
 * Period returns resolved for a position.
 *
 * @remarks
 * The calendar-year, calendar-month and selected-window returns
 * of the chosen position, as chained decimal strings. The shape
 * itself is shared with the portfolio overview.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PeriodReturns } from "@/presentation/types/period-returns.types"

// A position uses the shared period returns shape unchanged.
type PositionPeriodReturns = PeriodReturns

export { type PositionPeriodReturns }
