/**
 * @summary
 * Calculates quotas Held.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import Decimal from "decimal.js"

import { QuotaQuantity } from "@/value-objects"

interface CalculateQuotasHeldProps {
  lastPeriodQuotaQuantity: QuotaQuantity
  applicationQuotasQuantity: QuotaQuantity
  withdrawalQuotasQuantity: QuotaQuantity
}

/**
 * @summary
 * Calculates the total quotas held at end of period.
 *
 * @remarks
 * Adds previous quotas and applications, subtracts withdrawals.
 * Result is a valid QuotaQuantity, floored at zero.
 *
 * @param lastPeriodQuotaQuantity - Quotas held at
 *   previous period end.
 *
 * @returns QuotaQuantity instance.
 *
 * @example
 * const RESULT = calculateQuotasHeld({
 *   lastPeriodQuotaQuantity:
 *     QuotaQuantity.create("342021.111191"),
 *   applicationQuotasQuantity:
 *     QuotaQuantity.create("225825.442804"),
 *   withdrawalQuotasQuantity:
 *     QuotaQuantity.create("224675.226343"),
 * });
 */
export function calculateQuotasHeld({
  lastPeriodQuotaQuantity,
  applicationQuotasQuantity,
  withdrawalQuotasQuantity,
}: CalculateQuotasHeldProps): QuotaQuantity {
  const RESULT = lastPeriodQuotaQuantity.value
    .plus(applicationQuotasQuantity.value)
    .minus(withdrawalQuotasQuantity.value)

  return QuotaQuantity.create(Decimal.max(RESULT, 0))
}
