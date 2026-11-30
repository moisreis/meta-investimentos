/**
 * @summary
 * Defines the payload for creating a `Benchmark`.
 *
 * @remarks
 * The acronym is a unique market-style identifier.
 *
 * @example
 * const DTO: CreateBenchmarkDTO = {
 *   acronym: "**CDI**",
 *   name: "Certificado de Depósito Interbancário",
 * };
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface CreateBenchmarkDTO {
  acronym: string
  name: string
}
