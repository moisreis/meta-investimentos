/**
 * @summary
 * Provides the shared entity performance chart primitives.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

// Formats a snapshot timestamp as a short `dd/MM` UTC day,
// so the axis of a month-long window stays readable.
export function FormatChartDay(date: string): string {
  const DAY = new Date(date)
  const DATE = String(DAY.getUTCDate()).padStart(2, "0")
  const MONTH = String(DAY.getUTCMonth() + 1).padStart(2, "0")
  return `${DATE}/${MONTH}`
}
