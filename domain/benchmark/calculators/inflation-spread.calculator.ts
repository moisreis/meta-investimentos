/**
 * @summary
 * Calculates inflation Spread.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignedPercentage } from "@/value-objects"

interface CalculatePortfolioInflationSpreadProps {
  portfolioReturn: SignedPercentage
  inflationRate: SignedPercentage
}

/**
 * @summary
 * Calculates the inflation spread for a Portfolio.
 *
 * @remarks
 * Subtracts the monthly **IPCA** inflation index from the
 * portfolio return. Result is rounded to 2 decimal places.
 *
 * @param portfolioReturn - Portfolio return for period (%).
 *
 * @returns The inflation spread.
 *
 * @example
 * const RESULT = calculatePortfolioInflationSpread({
 *   portfolioReturn: SignedPercentage.create("1.04"),
 *   inflationRate: SignedPercentage.create("0.45"),
 * });
 */
export function calculatePortfolioInflationSpread({
  portfolioReturn,
  inflationRate,
}: CalculatePortfolioInflationSpreadProps): SignedPercentage {
  return SignedPercentage.create(
    portfolioReturn.value.minus(inflationRate.value)
  )
}
