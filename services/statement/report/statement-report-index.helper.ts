/**
 * @summary
 * Resolves a report index and its monthly readings.
 *
 * @remarks
 * The availability check and the report builder ask the same
 * question of an index: does it have a reading for this month?
 * Keeping the lookup and the reading check here gives both the
 * same answer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { NormalizeAcronym } from "@/lib/benchmark/normalize-acronym"
import {
  calculateBenchmarkMonthlyRates,
  type BenchmarkRateEntry,
} from "@/domain/benchmark/calculators/benchmark-monthly-series.calculator"

/**
 * @summary
 * Finds an index by its normalized acronym.
 */
export function FindStatementReportIndex<
  T extends { acronym: string },
>(benchmarks: readonly T[], acronym: string): T | undefined {
  const TARGET = NormalizeAcronym(acronym)
  return benchmarks.find(
    (benchmark) => NormalizeAcronym(benchmark.acronym) === TARGET
  )
}

/**
 * @summary
 * Reports whether an index has a reading for a month.
 */
export function HasStatementReportIndexReading(
  entries: readonly BenchmarkRateEntry[],
  month: string
): boolean {
  const [READING] = calculateBenchmarkMonthlyRates({
    entries,
    months: [month],
  })

  return READING?.rate !== null && READING?.rate !== undefined
}
