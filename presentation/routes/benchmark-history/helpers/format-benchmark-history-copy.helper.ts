/**
 * @summary
 * Provides the Benchmark History copy formatters.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { FormatMonth } from "@/presentation/presenters/date.presenter"

import { BuildBenchmarkHistoryMonthDate } from "./build-benchmark-history-month.helper"

/**
 * @summary
 * Formats the delete dialog description of an entry.
 *
 * @remarks
 * Names the entry by its index and its month, because that pair
 * is what makes an entry unique: a rate on its own says nothing
 * about which row is about to be removed.
 *
 * @param acronym - The acronym of the index of the entry.
 * @param date - The stored date of the entry.
 *
 * @returns The delete dialog description.
 *
 * @example
 * const DESCRIPTION = FormatDeleteBenchmarkHistoryDescription(
 *   "CDI",
 *   "2026-03-01T00:00:00.000Z"
 * );
 */
export function FormatDeleteBenchmarkHistoryDescription(
  acronym: string,
  date: string
): string {
  return (
    `Deseja excluir a taxa de "${acronym}" em ` +
    `${FormatMonth(BuildBenchmarkHistoryMonthDate(date))}? ` +
    "Esta ação não pode ser desfeita."
  )
}
