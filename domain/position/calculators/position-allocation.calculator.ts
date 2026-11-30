/**
 * @summary
 * Calculates position Allocation.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import Decimal from "decimal.js"

import { SignedPercentage } from "@/value-objects"
import { ValidationError } from "@errors/validation.error"

// The percentage a position holds when it is the only one.
const FULL_ALLOCATION = new Decimal(100)

interface CalculatePositionAllocationProps {
  // How many positions share the portfolio.
  positionsCount: number
}

/**
 * @summary
 * Calculates the even allocation of a position.
 *
 * @remarks
 * Splits the whole portfolio evenly between every position, so a
 * single position holds 100% and two positions hold 50% each.
 * Result is normalized by `SignedPercentage`.
 *
 * @param props - The calculation input.
 *
 * @returns The even allocation percentage.
 *
 * @example
 * const RESULT = calculatePositionAllocation({
 *   positionsCount: 2,
 * });
 */
export function calculatePositionAllocation({
  positionsCount,
}: CalculatePositionAllocationProps): SignedPercentage {
  if (!Number.isInteger(positionsCount) || positionsCount < 1) {
    throw new ValidationError(
      "`Position` allocation requires at least one position."
    )
  }

  return SignedPercentage.create(
    FULL_ALLOCATION.dividedBy(positionsCount)
  )
}
