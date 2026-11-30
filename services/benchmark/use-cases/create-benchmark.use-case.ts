/**
 * @summary
 * Executes the Create Benchmark use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Benchmark } from "@domain/benchmark/entities/benchmark.entity"
import { IBenchmark } from "@domain/benchmark/interfaces/benchmark.interface"
import type { BenchmarkResponseDTO } from "../dto/benchmark-response.dto"
import {
  toCreateBenchmarkProps,
  toResponseDTO,
} from "../mappers/benchmark.mapper"

export interface CreateBenchmarkInput {
  acronym: string
  name: string
}

/**
 * @summary
 * Creates a new `Benchmark` and persists it.
 *
 * @remarks
 * Builds entity props through the create mapper and saves the
 * benchmark with the benchmark repository.
 *
 * @example
 * const BENCHMARK = await CREATE_BENCHMARK_USE_CASE.execute({
 *   acronym: "**CDI**",
 *   name: "Certificado de Depósito Interbancário",
 * });
 */
export class CreateBenchmarkUseCase {
  constructor(private benchmarkRepository: IBenchmark) {}

  /**
   * @summary
   * Creates and persists a new benchmark.
   *
   * @remarks
   * Builds entity props through the create mapper and saves the
   * benchmark with the benchmark repository.
   *
   * @param input - The benchmark creation payload.
   *
   * @returns The persisted benchmark.
   *
   * @example
   * const BENCHMARK = await CREATE_BENCHMARK_USE_CASE.execute({
   *   acronym: "**CDI**",
   *   name: "Certificado de Depósito Interbancário",
   * });
   */
  async execute(
    input: CreateBenchmarkInput
  ): Promise<BenchmarkResponseDTO> {
    const PROPS = toCreateBenchmarkProps(input)
    const BENCHMARK = Benchmark.create(PROPS)
    const SAVED = await this.benchmarkRepository.save(BENCHMARK)
    return toResponseDTO(SAVED)
  }
}
