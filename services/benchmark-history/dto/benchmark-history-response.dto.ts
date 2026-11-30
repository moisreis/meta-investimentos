/**
 * @summary
 * Represents the shape of the benchmark history response.
 *
 * @remarks
 * This DTO is the format of the response for benchmark history
 * queries and mutations. Ids are strings, dates are ISO 8601,
 * and the rate is a decimal string.
 *
 * @example
 * const RESPONSE = TO_RESPONSE_DTO(HISTORY_ENTITY);
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface BenchmarkHistoryResponseDTO {
  id: string
  benchmarkId: string
  date: string
  rate: string
  createdAt: string
}
