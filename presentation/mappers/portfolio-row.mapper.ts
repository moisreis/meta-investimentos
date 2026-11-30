/**
 * @summary
 * Maps Portfolio Row values between layers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"
import type { PortfolioResponseDTO } from "@/services/portfolio/dto/portfolio-response.dto"

/**
 * @summary
 * Projects a portfolio read model onto the portfolio row.
 *
 * @remarks
 * Keeps the 5 fields the screens render and drops the 2 that
 * stay in the service layer: `createdAt`, `updatedAt`.
 *
 * @param dto - The portfolio read model.
 *
 * @returns The portfolio row.
 *
 * @example
 * const ROW = ToPortfolioRow(DTO);
 */
export function ToPortfolioRow(
  dto: PortfolioResponseDTO
): PortfolioRow {
  return {
    id: dto.id,
    acronym: dto.acronym,
    name: dto.name,
    userId: dto.userId,
    annualInterestRate: dto.annualInterestRate,
  }
}

/**
 * @summary
 * Projects the portfolio read models onto the portfolio rows.
 *
 * @remarks
 * Keeps the 5 fields the screens render and drops the 2 that
 * stay in the service layer: `createdAt`, `updatedAt`.
 *
 * @param dtos - The portfolio read models.
 *
 * @returns The portfolio rows.
 *
 * @example
 * const ROWS = ToPortfolioRows(DTO);
 */
export function ToPortfolioRows(
  dtos: PortfolioResponseDTO[]
): PortfolioRow[] {
  return dtos.map(ToPortfolioRow)
}
