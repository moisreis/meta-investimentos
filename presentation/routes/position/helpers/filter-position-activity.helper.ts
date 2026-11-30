/**
 * @summary
 * Provides the Filter Position Activity helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { DateRange } from "react-day-picker"

import { FilterActivityRows } from "@/presentation/parts/filters/shared-filter-activity.helper"
import type { PortfolioActivityRow } from "@/presentation/types/portfolio-activity-row.types"

/**
 * @summary
 * Filters the activity rows of a position to a window.
 *
 * @param rows - The activity rows of the position, newest
 *               first.
 * @param range - The selected window, or `undefined`.
 *
 * @returns The rows inside the selected window.
 */
export function FilterPositionActivity(
  rows: readonly PortfolioActivityRow[],
  range: DateRange | undefined
): PortfolioActivityRow[] {
  return FilterActivityRows(rows, range)
}
