/**
 * @summary
 * Time window accepted by the CVM fund valuation import.
 *
 * @remarks
 * Resolved to a UTC date range by the import use case. Relative
 * options are clamped to the current year; the previous-year
 * option resolves to that year's full December.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export const CVM_IMPORT_WINDOWS = [
  "today",
  "week",
  "month",
  "year-to-date",
  "last-2-months",
  "last-6-months",
  "last-month-of-previous-year",
] as const

export type CvmImportWindow = (typeof CVM_IMPORT_WINDOWS)[number]
