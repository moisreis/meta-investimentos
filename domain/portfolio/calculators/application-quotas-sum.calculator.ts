/**
 * @summary
 * Calculates application Quotas Sum.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { QuotaQuantity } from "@/value-objects"

interface CalculatePortfolioApplicationQuotasSumProps {
  quotaQuantity: { value: QuotaQuantity }[]
}

/**
 * @summary
 * Calculates the portfolio's total application quotas.
 *
 * @remarks
 * Sums application quota quantities from every position. Returns
 * zero if array is empty.
 *
 * @param quotaQuantity - Application quotas per position.
 *
 * @returns QuotaQuantity instance.
 *
 * @example
 * const RESULT = calculatePortfolioApplicationQuotasSum({
 *   quotaQuantity: [
 *     { value: QuotaQuantity.create("225825.442804") },
 *     { value: QuotaQuantity.create("200000.000000") },
 *   ],
 * });
 */
export function calculatePortfolioApplicationQuotasSum({
  quotaQuantity,
}: CalculatePortfolioApplicationQuotasSumProps): QuotaQuantity {
  const SUM = quotaQuantity.reduce(
    (acc, { value }) => acc.plus(value.value),
    QuotaQuantity.create(0).value
  )

  return QuotaQuantity.create(SUM)
}
