/**
 * @summary
 * Represents the shape of the benchmark response.
 *
 * @remarks
 * This DTO is the format of the response for benchmark queries
 * and mutations. The id is a string and the creation date is an
 * ISO 8601 string.
 *
 * @example
 * const RESPONSE = TO_RESPONSE_DTO(BENCHMARK_ENTITY);
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface BenchmarkResponseDTO {
  id: string
  acronym: string
  name: string
  createdAt: string
}
