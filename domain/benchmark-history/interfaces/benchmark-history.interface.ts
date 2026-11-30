/**
 * @summary
 * Defines the Benchmark History contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BenchmarkHistory } from "@domain/benchmark-history/entities/benchmark-history.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `BenchmarkHistory`.
 *
 * @remarks
 * An `IBenchmarkHistory` persists, retrieves, and removes
 * benchmark history. Supports lookup by id, benchmark id, and
 * date.
 *
 * @example
 * const BH = await BENCH_HIST_REPO.findById(ID);
 */
export interface IBenchmarkHistory {
  /**
   * @summary
   * Retrieves the benchmark history with the provided id.
   *
   * @remarks
   * Returns null when no benchmark history matches.
   *
   * @param id - The unique identifier of the benchmark history.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BH = await BENCH_HIST_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<BenchmarkHistory | null>

  /**
   * @summary
   * Retrieves all history of the provided benchmark.
   *
   * @remarks
   * Returns an empty array when no entries match.
   *
   * @param benchmarkId - The unique identifier of the benchmark.
   *
   * @returns The matching entries.
   *
   * @example
   * const BHS = await BENCH_HIST_REPO
   *   .findAllByBenchmarkId(BENCH_ID);
   */
  findAllByBenchmarkId(
    benchmarkId: EntityId
  ): Promise<BenchmarkHistory[]>

  /**
   * @summary
   * Retrieves all history of the provided benchmarks.
   *
   * @remarks
   * Returns an empty array when no entries match.
   *
   * @param benchmarkIds - The identifiers of the benchmarks.
   *
   * @returns The matching entries.
   *
   * @example
   * const BHS = await BENCH_HIST_REPO
   *   .findAllByBenchmarkIds(BENCH_IDS);
   */
  findAllByBenchmarkIds(
    benchmarkIds: EntityId[]
  ): Promise<BenchmarkHistory[]>

  /**
   * @summary
   * Retrieves the benchmarks' history within the period.
   *
   * @remarks
   * The period is inclusive of both dates. Returns an empty array
   * when no entries match.
   *
   * @param benchmarkIds - The identifiers of the benchmarks.
   *
   * @returns The matching entries.
   *
   * @example
   * const BHS = await BENCH_HIST_REPO
   *   .findAllByBenchmarkIdsInPeriod(IDS, START, END);
   */
  findAllByBenchmarkIdsInPeriod(
    benchmarkIds: EntityId[],
    startDate: Date,
    endDate: Date
  ): Promise<BenchmarkHistory[]>

  /**
   * @summary
   * Retrieves the benchmark's history on the provided date.
   *
   * @remarks
   * Returns null when no entry matches.
   *
   * @param benchmarkId - The unique identifier of the benchmark.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BH = await BENCH_HIST_REPO
   *   .findByBenchmarkIdAndDate(BENCH_ID, DATE);
   */
  findByBenchmarkIdAndDate(
    benchmarkId: EntityId,
    date: Date
  ): Promise<BenchmarkHistory | null>

  /**
   * @summary
   * Persists the provided benchmark history.
   *
   * @remarks
   * Inserts a new record when the entry has no id; otherwise
   * updates the existing record.
   *
   * @param benchmarkHistory - The benchmark history to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const BH = await BENCH_HIST_REPO.save(NEW_BH);
   */
  save(
    benchmarkHistory: BenchmarkHistory
  ): Promise<BenchmarkHistory>

  /**
   * @summary
   * Removes the benchmark history with the provided id.
   *
   * @remarks
   * Resolves when the entry is removed.
   *
   * @param id - The unique identifier of the benchmark history.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await BENCH_HIST_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
