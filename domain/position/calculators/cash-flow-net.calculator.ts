/**
 * @summary
 * Calculates cash Flow Net.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignedMoney, type PositiveMoney } from "@/value-objects"

interface CalculateCashFlowNetProps {
  applications: PositiveMoney
  withdrawals: PositiveMoney
}

/**
 * @summary
 * Calculates the net cash flow for a position.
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
 * const RESULT = calculateCashFlowNet({
 *   applications: PositiveMoney.create("1000000"),
 *   withdrawals: PositiveMoney.create("250000"),
 * });
 */
export function calculateCashFlowNet({
  applications,
  withdrawals,
}: CalculateCashFlowNetProps): SignedMoney {
  return SignedMoney.create(
    applications.value.minus(withdrawals.value)
  )
}
