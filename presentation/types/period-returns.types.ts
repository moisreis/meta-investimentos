/**
 * @summary
 * Period returns shared by the portfolio and position views.
 *
 * @remarks
 * Both overview screens chain the same calendar-year,
 * calendar-month and selected-window returns, as decimal strings.
 * One shape keeps the two screens from drifting apart.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface PeriodReturns {
  // Chained year return. Null when the horizon cannot be
  // resolved.
  yearReturn: string | null

  // Chained month return. Null when the horizon cannot be
  // resolved.
  monthReturn: string | null

  // Chained return of the selected window. Null when the
  // window holds fewer than two usable daily returns.
  periodReturn: string | null
}
