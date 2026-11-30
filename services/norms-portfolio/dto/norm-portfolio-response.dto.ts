/**
 * @summary
 * Represents the shape of the norm-portfolio response.
 *
 * @remarks
 * This DTO is the format of the response for norm-portfolio
 * queries and mutations.
 *
 * @example
 * const RESPONSE = TO_RESPONSE_DTO(NORM_RELATION_ENTITY);
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface NormPortfolioResponseDTO {
  id: string
  normId: string
  portfolioId: string
  minAllocation: string
  maxAllocation: string
  targetAllocation: string
  createdAt: string
}
