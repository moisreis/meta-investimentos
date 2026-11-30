/**
 * @summary
 * Executes the Update Benchmark use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IBenchmark } from "@domain/benchmark/interfaces/benchmark.interface"
import { NotFoundError } from "@errors/not-found.error"
import { EntityId } from "@/value-objects"
import type { BenchmarkResponseDTO } from "../dto/benchmark-response.dto"
import { toResponseDTO } from "../mappers/benchmark.mapper"

export interface UpdateBenchmarkInput {
  benchmarkId: string
  acronym?: string
  name?: string
}

/**
 * @summary
 * Updates an existing `Benchmark`.
 *
 * @remarks
 * Fetches the benchmark, applies `rename` and `changeAcronym`
 * for the provided fields, and persists the updated entity.
 *
 * @example
 * const BENCHMARK = await UPDATE_BENCHMARK_USE_CASE.execute({
 *   benchmarkId: "benchmark-1",
 *   name: "Certificado de Depósito Interbancário",
 * });
 */
export class UpdateBenchmarkUseCase {
  constructor(private benchmarkRepository: IBenchmark) {}

  /**
   * @summary
   * Updates and persists a benchmark.
   *
   * @remarks
   * Fetches the benchmark, applies `rename` and `changeAcronym`
   * for the provided fields, and persists the updated entity.
   *
   * @param input - Payload with the target benchmark id
   *                and field updates.
   *
   * @returns The updated benchmark.
   *
   * @example
   * const BENCHMARK = await UPDATE_BENCHMARK_USE_CASE.execute({
   *   benchmarkId: "benchmark-1",
   *   name: "Certificado de Depósito Interbancário",
   * });
   */
  async execute(
    input: UpdateBenchmarkInput
  ): Promise<BenchmarkResponseDTO> {
    const ID = EntityId.create(input.benchmarkId)
    const BENCHMARK = await this.benchmarkRepository.findById(ID)
    if (!BENCHMARK) {
      throw new NotFoundError("`Benchmark` not found.")
    }
    let UPDATED = BENCHMARK
    if (input.name !== undefined) {
      UPDATED = UPDATED.rename(input.name)
    }
    if (input.acronym !== undefined) {
      UPDATED = UPDATED.changeAcronym(input.acronym)
    }
    const SAVED = await this.benchmarkRepository.save(UPDATED)
    return toResponseDTO(SAVED)
  }
}
