/**
 * @summary
 * Calculates risk Free Spread.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignedPercentage } from "@/value-objects"

interface CalculatePortfolioRiskFreeSpreadProps {
  portfolioReturn: SignedPercentage
  riskFreeRate: SignedPercentage
}

/**
 * @summary
 * Calculates the risk-free spread for a Portfolio.
 *
 * @remarks
 * Subtracts the monthly **CDI** rate from the portfolio return.
 * Result is rounded to 2 decimal places.
 *
 * @param portfolioReturn - Portfolio return for period (%).
 *
 * @returns The risk-free spread.
 *
 * @example
 * const RESULT = calculatePortfolioRiskFreeSpread({
 *   portfolioReturn: SignedPercentage.create("1.04"),
 *   riskFreeRate: SignedPercentage.create("0.95"),
 * });
 */
export function calculatePortfolioRiskFreeSpread({
  portfolioReturn,
  riskFreeRate,
}: CalculatePortfolioRiskFreeSpreadProps): SignedPercentage {
  return SignedPercentage.create(
    portfolioReturn.value.minus(riskFreeRate.value)
  )
}
