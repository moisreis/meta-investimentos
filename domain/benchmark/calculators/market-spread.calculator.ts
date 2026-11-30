/**
 * @summary
 * Calculates market Spread.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignedPercentage } from "@/value-objects"

interface CalculatePortfolioMarketSpreadProps {
  portfolioReturn: SignedPercentage
  marketRate: SignedPercentage
}

/**
 * @summary
 * Calculates the market spread for a Portfolio.
 *
 * @remarks
 * Subtracts the monthly **Ibovespa** market index from the
 * portfolio return. Result is rounded to 2 decimal places.
 *
 * @param portfolioReturn - Portfolio return for period (%).
 *
 * @returns The market spread.
 *
 * @example
 * const RESULT = calculatePortfolioMarketSpread({
 *   portfolioReturn: SignedPercentage.create("1.04"),
 *   marketRate: SignedPercentage.create("1.20"),
 * });
 */
export function calculatePortfolioMarketSpread({
  portfolioReturn,
  marketRate,
}: CalculatePortfolioMarketSpreadProps): SignedPercentage {
  return SignedPercentage.create(
    portfolioReturn.value.minus(marketRate.value)
  )
}
