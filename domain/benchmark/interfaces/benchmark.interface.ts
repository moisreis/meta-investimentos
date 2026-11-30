/**
 * @summary
 * Defines the Benchmark contracts.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { Benchmark } from "@domain/benchmark/entities/benchmark.entity"
import type { EntityId } from "@/value-objects"

/**
 * @summary
 * Defines the repository contract for `Benchmark` entities.
 *
 * @remarks
 * An `IBenchmark` persists, retrieves, and removes benchmarks.
 * Supports lookup by id and acronym.
 *
 * @example
 * const BENCH = await BENCHMARK_REPO.findById(ID);
 */
export interface IBenchmark {
  /**
   * @summary
   * Retrieves the benchmark with the provided id.
   *
   * @remarks
   * Returns null when no benchmark matches.
   *
   * @param id - The unique identifier of the benchmark.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BENCH = await BENCHMARK_REPO.findById(ID);
   */
  findById(id: EntityId): Promise<Benchmark | null>

  /**
   * @summary
   * Retrieves the benchmark with the provided acronym.
   *
   * @remarks
   * Returns null when no benchmark matches.
   *
   * @param acronym - The acronym of the benchmark.
   *
   * @returns The entry or `null`.
   *
   * @example
   * const BENCH = await BENCHMARK_REPO.findByAcronym(ACRO);
   */
  findByAcronym(acronym: string): Promise<Benchmark | null>

  /**
   * @summary
   * Retrieves all benchmarks, optionally paginated.
   *
   * @remarks
   * Use limit and offset to paginate results.
   *
   * @param options - The pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const BENCHS = await BENCHMARK_REPO.findAll();
   */
  findAll(options?: {
    limit?: number
    offset?: number
  }): Promise<Benchmark[]>

  /**
   * @summary
   * Retrieves all benchmarks with the provided ids.
   *
   * @remarks
   * Returns an empty array when no benchmarks match.
   *
   * @param ids - The identifiers of the benchmarks.
   *
   * @returns The matching entities.
   *
   * @example
   * const BENCHS = await BENCHMARK_REPO.findAllByIds(IDS);
   */
  findAllByIds(ids: EntityId[]): Promise<Benchmark[]>

  /**
   * @summary
   * Persists the provided benchmark.
   *
   * @remarks
   * Inserts a new record when the benchmark has no id; otherwise
   * updates the existing record.
   *
   * @param benchmark - The benchmark to persist.
   *
   * @returns The persisted entry.
   *
   * @example
   * const BENCH = await BENCHMARK_REPO.save(NEW_BENCH);
   */
  save(benchmark: Benchmark): Promise<Benchmark>

  /**
   * @summary
   * Removes the benchmark with the provided id.
   *
   * @remarks
   * Resolves when the benchmark is removed.
   *
   * @param id - The unique identifier of the benchmark.
   *
   * @returns Resolves when removed.
   *
   * @example
   * await BENCHMARK_REPO.delete(ID);
   */
  delete(id: EntityId): Promise<void>
}
