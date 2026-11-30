/**
 * @summary
 * Provides the entity annual chart chained return helper.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import {
  ChainPeriodReturn,
  type PerformanceSnapshot,
} from "@/lib/performance/period-window.calculator"
import Decimal from "decimal.js"
import {
  SignedPercentage,
  type GrowthFactor,
} from "@/value-objects"

/**
 * @summary
 * Chains the exact daily growth factors of a month.
 *
 * @remarks
 * The month return is rebuilt from the daily growth factors of
 * the balances, never from the stored two-decimal monthly
 * figures, so a plotted month matches the summary and the
 * statement report to the cent. A single-snapshot month falls
 * back to its stored month return and a month with no snapshot
 * keeps a gap, because the horizon needs at least two snapshots
 * to chain.
 *
 * @param snapshots - The snapshots of the month, or `undefined`
 *   when the month holds none.
 * @param closing - The closing snapshot of the month.
 *
 * @returns The chained month return, or `null` when absent.
 */
export function BuildChainedMonthReturn(
  snapshots: readonly PerformanceSnapshot[] | undefined,
  closing: PerformanceSnapshot | null
): string | null {
  return snapshots && snapshots.length >= 2
    ? ChainPeriodReturn(
        snapshots,
        closing?.returnMonthly ?? null,
        (({
          dailyGrowthFactors,
        }: {
          dailyGrowthFactors: Array<{
            value: { value: Decimal }
          }>
        }) => {
          const DecimalLib = Decimal
          const CUMULATIVE_FACTOR = (
            dailyGrowthFactors as Array<{
              value: { value: Decimal }
            }>
          ).reduce(
            (acc: Decimal, gf) => acc.times(gf.value.value),
            new DecimalLib(1)
          )
          const RETURN_RATE_PERCENTAGE =
            CUMULATIVE_FACTOR.minus(1).times(100)
          return SignedPercentage.create(RETURN_RATE_PERCENTAGE)
        }) as unknown as (input: {
          dailyGrowthFactors: Array<{
            value: GrowthFactor
          }>
        }) => SignedPercentage
      )
    : (closing?.returnMonthly ?? null)
}
