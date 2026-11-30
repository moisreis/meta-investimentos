/**
 * @summary
 * Calculates application Sum.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { PositiveMoney } from "@/value-objects"

interface CalculatePortfolioApplicationSumProps {
  application: { value: PositiveMoney }[]
}

/**
 * @summary
 * Calculates total portfolio applications across all positions.
 *
 * @remarks
 * Sums application amounts from every position in portfolio.
 * Returns zero if array is empty.
 *
 * @param application - Array of position application amounts.
 *
 * @returns PositiveMoney instance.
 *
 * @example
 * const RESULT = calculatePortfolioApplicationSum({
 *   application: [
 *     { value: PositiveMoney.create("1000000") },
 *     { value: PositiveMoney.create("1100000") },
 *     { value: PositiveMoney.create("0") },
 *     { value: PositiveMoney.create("1000000") },
 *   ],
 * });
 */
export function calculatePortfolioApplicationSum({
  application,
}: CalculatePortfolioApplicationSumProps): PositiveMoney {
  const SUM = application.reduce(
    (acc, { value }) => acc.plus(value.value),
    PositiveMoney.create(0).value
  )

  return PositiveMoney.create(SUM)
}
