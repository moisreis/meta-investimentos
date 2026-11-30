/**
 * @summary
 * Benchmark row rendered by the presentation layer.
 *
 * @remarks
 * Projects the benchmark read model onto the fields the screens
 * actually render. The `createdAt` field stays in the service
 * layer.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface BenchmarkRow {
  id: string
  acronym: string
  name: string
}
