/**
 * @summary
 * Defines the payload for creating a norm-portfolio relation.
 *
 * @remarks
 * Allocations obey min <= target <= max.
 *
 * @example
 * const DTO: CreateNormPortfolioDTO = {
 *   normId: "norm-1",
 *   portfolioId: "portfolio-1",
 *   minAllocation: "5",
 *   maxAllocation: "20",
 *   targetAllocation: "12",
 * };
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface CreateNormPortfolioDTO {
  normId: string
  portfolioId: string
  minAllocation: string
  maxAllocation: string
  targetAllocation: string
}
