/**
 * @summary
 * Provides the Shared Filter Activity helpers.
 *
 * @remarks
 * Activity rows of a portfolio and of a position are filtered by
 * the same inclusive UTC day window. Keeping the comparison in
 * one helper means a chosen date range cannot include a movement
 * in one view and exclude it in the other.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { DateRange } from "react-day-picker"

import { ToDayKey } from "@/lib/date/day-key"
import type { PortfolioActivityRow } from "@/presentation/types/portfolio-activity-row.types"

/**
 * @summary
 * Filters activity rows to a selected day window.
 *
 * @param rows - The activity rows, newest first.
 * @param range - The selected window, or `undefined`.
 *
 * @returns The rows inside the window, or every row when no
 *   complete window is selected.
 */
export function FilterActivityRows(
  rows: readonly PortfolioActivityRow[],
  range: DateRange | undefined
): PortfolioActivityRow[] {
  const FROM = range?.from ? ToDayKey(range.from) : undefined
  const TO = range?.to ? ToDayKey(range.to) : undefined

  if (!FROM || !TO) return [...rows]

  return rows.filter((row) => {
    const KEY = row.date.slice(0, 10)
    return KEY >= FROM && KEY <= TO
  })
}
