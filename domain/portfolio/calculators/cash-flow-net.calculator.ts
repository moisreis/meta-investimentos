/**
 * @summary
 * Calculates cash Flow Net.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignedMoney, type PositiveMoney } from "@/value-objects"

interface CalculatePortfolioCashFlowNetProps {
  applications: PositiveMoney
  withdrawals: PositiveMoney
}

/**
 * @summary
 * Calculates the net cash flow for a Portfolio.
 *
 * @remarks
 * Subtracts total withdrawals from total applications. Result
 * can be positive, zero, or negative.
 *
 * @param applications - Total application amount.
 *
 * @returns SignedMoney instance.
 *
 * @example
 * const RESULT = calculatePortfolioCashFlowNet({
 *   applications: PositiveMoney.create("5140000"),
 *   withdrawals: PositiveMoney.create("4000000"),
 * });
 */
export function calculatePortfolioCashFlowNet({
  applications,
  withdrawals,
}: CalculatePortfolioCashFlowNetProps): SignedMoney {
  return SignedMoney.create(
    applications.value.minus(withdrawals.value)
  )
}
