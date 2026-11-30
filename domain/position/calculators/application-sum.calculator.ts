/**
 * @summary
 * Calculates application Sum.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { PositiveMoney } from "@/value-objects"

interface CalculateApplicationSumProps {
  application: { value: PositiveMoney }[]
}

/**
 * @summary
 * Calculates the total application amount from multiple entries.
 *
 * @remarks
 * Sums all application amounts in the array. Returns zero if
 * array is empty.
 *
 * @param application - Array of application amounts.
 *
 * @returns PositiveMoney instance.
 *
 * @example
 * const RESULT = calculateApplicationSum({
 *   application: [
 *     { value: PositiveMoney.create("1000000") },
 *     { value: PositiveMoney.create("500000") },
 *   ],
 * });
 */
export function calculateApplicationSum({
  application,
}: CalculateApplicationSumProps): PositiveMoney {
  const SUM = application.reduce(
    (acc, { value }) => acc.plus(value.value),
    PositiveMoney.create(0).value
  )

  return PositiveMoney.create(SUM)
}
