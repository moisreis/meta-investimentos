/**
 * @summary
 * Maps Benchmark Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BenchmarkRow } from "@/presentation/types/benchmark-row.types"
import type { BenchmarkResponseDTO } from "@/services/benchmark/dto/benchmark-response.dto"

/**
 * @summary
 * Projects a benchmark read model onto the benchmark row.
 *
 * @remarks
 * Keeps the 3 fields the screens render and drops `createdAt`,
 * which stays in the service layer.
 *
 * @param dto - The benchmark read model.
 *
 * @returns The benchmark row.
 *
 * @example
 * const ROW = ToBenchmarkRow(DTO);
 */
export function ToBenchmarkRow(
  dto: BenchmarkResponseDTO
): BenchmarkRow {
  return {
    id: dto.id,
    acronym: dto.acronym,
    name: dto.name,
  }
}

/**
 * @summary
 * Projects the benchmark read models onto the rows.
 *
 * @remarks
 * Keeps the 3 fields the screens render and drops `createdAt`,
 * which stays in the service layer.
 *
 * @param dtos - The benchmark read models.
 *
 * @returns The benchmark rows.
 *
 * @example
 * const ROWS = ToBenchmarkRows(DTOS);
 */
export function ToBenchmarkRows(
  dtos: BenchmarkResponseDTO[]
): BenchmarkRow[] {
  return dtos.map(ToBenchmarkRow)
}
