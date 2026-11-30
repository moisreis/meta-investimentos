/**
 * @summary
 * Maps Position Weight Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PositionWeightRow } from "@/presentation/types/position-weight-row.types"
import type { PositionWeightResponseDTO } from "@/services/position/dto/position-weight-response.dto"

/**
 * @summary
 * Projects the position weight read model onto the position
 * weight row.
 *
 * @remarks
 * Keeps the 5 fields the screens render and copies them as they
 * are, because the share is already normalized by the service
 * layer.
 *
 * @param dto - The position weight read model.
 *
 * @returns The position weight row.
 *
 * @example
 * const ROW = ToPositionWeightRow(DTO);
 */
export function ToPositionWeightRow(
  dto: PositionWeightResponseDTO
): PositionWeightRow {
  return {
    positionId: dto.positionId,
    portfolioId: dto.portfolioId,
    fundId: dto.fundId,
    weight: dto.weight,
    investedValue: dto.investedValue,
  }
}

/**
 * @summary
 * Projects the position weight read models onto the position
 * weight rows.
 *
 * @remarks
 * Keeps the 5 fields the screens render and copies them as they
 * are, because the share is already normalized by the service
 * layer.
 *
 * @param dtos - The position weight read models.
 *
 * @returns The position weight rows.
 *
 * @example
 * const ROWS = ToPositionWeightRows(DTOS);
 */
export function ToPositionWeightRows(
  dtos: PositionWeightResponseDTO[]
): PositionWeightRow[] {
  return dtos.map(ToPositionWeightRow)
}
