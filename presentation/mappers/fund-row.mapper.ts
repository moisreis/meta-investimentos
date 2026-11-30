/**
 * @summary
 * Maps Fund Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { FundRow } from "@/presentation/types/fund-row.types"
import type { FundResponseDTO } from "@/services/fund/dto/fund-response.dto"

/**
 * @summary
 * Projects a fund read model onto the fund row.
 *
 * @remarks
 * Keeps the 8 fields the screens render and drops 2 that stay in
 * the service layer: `createdAt`, `updatedAt`.
 *
 * @param dto - The fund read model.
 *
 * @returns The fund row.
 *
 * @example
 * const ROW = ToFundRow(DTO);
 */
export function ToFundRow(dto: FundResponseDTO): FundRow {
  return {
    id: dto.id,
    cnpj: dto.cnpj,
    name: dto.name,
    administrationFee: dto.administrationFee,
    performanceFee: dto.performanceFee,
    bankId: dto.bankId,
    benchmarkId: dto.benchmarkId,
    normId: dto.normId,
    categoryId: dto.categoryId,
  }
}

/**
 * @summary
 * Projects the fund read models onto the fund rows.
 *
 * @remarks
 * Keeps the 8 fields the screens render and drops 2 that stay in
 * the service layer: `createdAt`, `updatedAt`.
 *
 * @param dtos - The fund read models.
 *
 * @returns The fund rows.
 *
 * @example
 * const ROWS = ToFundRows(DTO);
 */
export function ToFundRows(dtos: FundResponseDTO[]): FundRow[] {
  return dtos.map(ToFundRow)
}
