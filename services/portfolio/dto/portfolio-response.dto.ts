/**
 * @summary
 * Represents the shape of the portfolio response.
 *
 * @remarks
 * This DTO is the format of the response for portfolio queries
 * and mutations. Ids are strings, dates are ISO 8601, and
 * percentages are decimal strings.
 *
 * @example
 * const RESPONSE = TO_RESPONSE_DTO(PORTFOLIO_ENTITY);
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */
export interface PortfolioResponseDTO {
  id: string
  acronym: string
  name: string
  userId: string
  annualInterestRate: string
  createdAt: string
  updatedAt: string
}
