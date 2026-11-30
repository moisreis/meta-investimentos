/**
 * @summary
 * Presents short Month Year values for the UI.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { FormatUtcDate } from "./date.presenter"

/**
 * @param iso - The ISO 8601 date string.
 *
 * @returns The formatted short month/year label.
 */
export function FormatShortMonthYear(iso: string): string {
  const DATE = new Date(iso)

  if (Number.isNaN(DATE.getTime())) {
    return FormatUtcDate(iso)
  }

  const MONTH = DATE.getUTCMonth()
  const YEAR = DATE.getUTCFullYear()

  const LABELS = [
    "JAN",
    "FEV",
    "MAR",
    "ABR",
    "MAI",
    "JUN",
    "JUL",
    "AGO",
    "SET",
    "OUT",
    "NOV",
    "DEZ",
  ]

  return `${LABELS[MONTH] ?? ""}/${YEAR}`
}
