/**
 * @summary
 * Calculates earnings.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { SignedMoney } from "@/value-objects"

interface CalculateEarningsProps {
  currentBalance: SignedMoney
  initialBalance: SignedMoney
  cashFlow: SignedMoney
}

/**
 * @summary
 * Calculates the earnings for a position in a period.
 *
 * @remarks
 * Subtracts initial balance and cash flow from current balance.
 * Result can be positive, zero, or negative.
 *
 * @param currentBalance - Balance at period end.
 *
 * @returns SignedMoney instance.
 *
 * @example
 * const RESULT = calculateEarnings({
 *   currentBalance: SignedMoney.create("1534123.40"),
 *   initialBalance: SignedMoney.create("1513005.63"),
 *   cashFlow: SignedMoney.create("0.00"),
 * });
 */
export function calculateEarnings({
  currentBalance,
  initialBalance,
  cashFlow,
}: CalculateEarningsProps): SignedMoney {
  return SignedMoney.create(
    currentBalance.value
      .minus(initialBalance.value)
      .minus(cashFlow.value)
  )
}
