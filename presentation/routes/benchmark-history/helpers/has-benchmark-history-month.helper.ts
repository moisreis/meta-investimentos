/**
 * @summary
 * Provides the Has Benchmark History Month helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BenchmarkHistoryResponseDTO } from "@/services/benchmark-history/dto/benchmark-history-response.dto"

/**
 * @summary
 * Reports whether an index already holds a reading for a date.
 *
 * @remarks
 * Dates are compared as instants, so the anchored first day of
 * the month matches a stored reading whatever its time part.
 * The entry being corrected can be excluded from the lookup.
 *
 * @param entries - The readings of the index.
 * @param date - The anchored date to test.
 * @param excludedId - An entry to ignore, when correcting one.
 *
 * @returns Whether the date is already taken.
 */
export function HasBenchmarkHistoryMonth(
  entries: readonly BenchmarkHistoryResponseDTO[],
  date: string,
  excludedId?: string
): boolean {
  return entries.some(
    (entry) =>
      entry.id !== excludedId &&
      Date.parse(entry.date) === Date.parse(date)
  )
}
