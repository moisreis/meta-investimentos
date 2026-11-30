/**
 * @summary
 * Calculates daily Factor.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import {
  GrowthFactor,
  type QuotaPrice,
  type QuotaQuantity,
  type SignedMoney,
} from "@/value-objects"
import { ValidationError } from "@/errors"

interface CalculateDailyFactorProps {
  currentDayQuotaValue: QuotaPrice
  currentDayQuotaQuantity: QuotaQuantity
  currentDayCashFlow: SignedMoney
  previousDayQuotaValue: QuotaPrice
  previousDayQuotaQuantity: QuotaQuantity
}

/**
 * @summary
 * Calculates the daily growth factor for a position.
 *
 * @remarks
 * Uses current/previous quota values, quantities, and cash flow.
 * Throws if previous day value or quantity is zero.
 *
 * @param currentDayQuotaValue - Current day quota price.
 *
 * @returns GrowthFactor instance.
 *
 * @example
 * const RESULT = calculateDailyFactor({
 *   currentDayQuotaValue: QuotaPrice.create("4.424818"),
 *   currentDayQuotaQuantity:
 *     QuotaQuantity.create("342021.111191"),
 *   currentDayCashFlow: SignedMoney.create("0"),
 *   previousDayQuotaValue: QuotaPrice.create("4.423720"),
 *   previousDayQuotaQuantity:
 *     QuotaQuantity.create("342021.111191"),
 * });
 */
export function calculateDailyFactor({
  currentDayQuotaValue,
  currentDayQuotaQuantity,
  currentDayCashFlow,
  previousDayQuotaValue,
  previousDayQuotaQuantity,
}: CalculateDailyFactorProps): GrowthFactor {
  const PREVIOUS_DAY_VALUE =
    previousDayQuotaQuantity.value.times(
      previousDayQuotaValue.value
    )

  if (PREVIOUS_DAY_VALUE.isZero()) {
    throw new ValidationError(
      "Daily factor cannot be calculated with a zero previous day quota value."
    )
  }

  return GrowthFactor.create(
    currentDayQuotaValue.value
      .times(currentDayQuotaQuantity.value)
      .minus(currentDayCashFlow.value)
      .dividedBy(PREVIOUS_DAY_VALUE)
  )
}
