/**
 * @summary
 * Calculates quotas Held Sum.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { QuotaQuantity } from "@/value-objects"

interface CalculatePortfolioQuotasHeldSumProps {
  quotaQuantity: { value: QuotaQuantity }[]
}

/**
 * @summary
 * Calculates total portfolio quotas held across all positions.
 *
 * @remarks
 * Sums quota quantities held by every position in portfolio.
 * Returns zero if array is empty.
 *
 * @param quotaQuantity - Quotas held per position.
 *
 * @returns QuotaQuantity instance.
 *
 * @example
 * const RESULT = calculatePortfolioQuotasHeldSum({
 *   quotaQuantity: [
 *     { value: QuotaQuantity.create("225825.442804") },
 *     { value: QuotaQuantity.create("100000.000000") },
 *   ],
 * });
 */
export function calculatePortfolioQuotasHeldSum({
  quotaQuantity,
}: CalculatePortfolioQuotasHeldSumProps): QuotaQuantity {
  const SUM = quotaQuantity.reduce(
    (acc, { value }) => acc.plus(value.value),
    QuotaQuantity.create(0).value
  )

  return QuotaQuantity.create(SUM)
}
