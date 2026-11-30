/**
 * @summary
 * Maps Norm Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { NormRow } from "@/presentation/types/norm-row.types"
import type { NormResponseDTO } from "@/services/norm/dto/norm-response.dto"

/**
 * @summary
 * Projects a norm read model onto the norm row.
 *
 * @remarks
 * Keeps the 7 fields the screens render and drops `createdAt`
 * and `updatedAt`, which stay in the service layer.
 *
 * @param dto - The norm read model.
 *
 * @returns The norm row.
 *
 * @example
 * const ROW = ToNormRow(DTO);
 */
export function ToNormRow(dto: NormResponseDTO): NormRow {
  return {
    id: dto.id,
    articleNumber: dto.articleNumber,
    name: dto.name,
    categoryId: dto.categoryId,
    minAllocation: dto.minAllocation,
    maxAllocation: dto.maxAllocation,
    targetAllocation: dto.targetAllocation,
  }
}

/**
 * @summary
 * Projects the norm read models onto the norm rows.
 *
 * @remarks
 * Keeps the 7 fields the screens render and drops `createdAt`
 * and `updatedAt`, which stay in the service layer.
 *
 * @param dtos - The norm read models.
 *
 * @returns The norm rows.
 *
 * @example
 * const ROWS = ToNormRows(DTOS);
 */
export function ToNormRows(dtos: NormResponseDTO[]): NormRow[] {
  return dtos.map(ToNormRow)
}
