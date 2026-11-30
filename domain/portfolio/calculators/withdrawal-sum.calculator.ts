/**
 * @summary
 * Calculates withdrawal Sum.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { PositiveMoney } from "@/value-objects"

interface CalculatePortfolioWithdrawalSumProps {
  withdrawal: { value: PositiveMoney }[]
}

/**
 * @summary
 * Calculates total portfolio withdrawals across all positions.
 *
 * @remarks
 * Sums withdrawal amounts from every position in portfolio.
 * Returns zero if array is empty.
 *
 * @param withdrawal - Array of position withdrawal amounts.
 *
 * @returns PositiveMoney instance.
 *
 * @example
 * const RESULT = calculatePortfolioWithdrawalSum({
 *   withdrawal: [
 *     { value: PositiveMoney.create("1000000") },
 *     { value: PositiveMoney.create("1000000") },
 *     { value: PositiveMoney.create("0") },
 *     { value: PositiveMoney.create("500000") },
 *   ],
 * });
 */
export function calculatePortfolioWithdrawalSum({
  withdrawal,
}: CalculatePortfolioWithdrawalSumProps): PositiveMoney {
  const SUM = withdrawal.reduce(
    (acc, { value }) => acc.plus(value.value),
    PositiveMoney.create(0).value
  )

  return PositiveMoney.create(SUM)
}
