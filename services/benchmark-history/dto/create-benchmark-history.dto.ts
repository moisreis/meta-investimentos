/**
 * @summary
 * Defines the payload for creating a `BenchmarkHistory`.
 *
 * @remarks
 * The rate may be positive or negative and is a decimal string;
 * the date is ISO 8601.
 *
 * @example
 * const DTO: CreateBenchmarkHistoryDTO = {
 *   benchmarkId: "benchmark-1",
 *   date: "2026-01-01T00:00:00.000Z",
 *   rate: "0.5",
 * };
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface CreateBenchmarkHistoryDTO {
  benchmarkId: string
  date: string
  rate: string
}
