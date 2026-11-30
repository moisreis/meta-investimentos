/**
 * @summary
 * Executes the List Benchmarks use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IBenchmark } from "@domain/benchmark/interfaces/benchmark.interface"
import type { BenchmarkResponseDTO } from "../dto/benchmark-response.dto"
import { toResponseDTO } from "../mappers/benchmark.mapper"

export interface ListBenchmarksInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `Benchmark` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const BENCHMARKS = await LIST_BENCHMARKS_USE_CASE.execute({});
 */
export class ListBenchmarksUseCase {
  constructor(private benchmarkRepository: IBenchmark) {}

  /**
   * @summary
   * Fetches all benchmarks, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching benchmarks.
   *
   * @example
   * const BENCHMARKS = await LIST_BENCHMARKS_USE_CASE
   *   .execute();
   */
  async execute(
    input: ListBenchmarksInput
  ): Promise<BenchmarkResponseDTO[]> {
    const BENCHMARKS = await this.benchmarkRepository.findAll({
      limit: input.limit,
      offset: input.offset,
    })
    return BENCHMARKS.map(toResponseDTO)
  }
}
