/**
 * @summary
 * Builds the entity annual earnings chart model.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type { EntityChartModel } from "@/presentation/parts/charts/entity-chart.types"
import type { PerformanceSnapshot } from "@/lib/performance/period-window.calculator"

import type { AnnualChartLabels } from "./entity-annual-chart-models.helper"
import {
  FormatMonthLabel,
  MONTH_COUNT,
  ToAmount,
} from "./entity-annual-chart-primitives.helper"
import { ChartId } from "./entity-chart-primitives.helper"
import { BuildEarningsSeries } from "./entity-annual-chart-series.helper"

/**
 * @summary
 * Builds the monthly earnings chart of an entity detail screen.
 *
 * @remarks
 * Sums the daily earnings of each calendar month of the year and
 * plots one column per month, so the reader sees which months of
 * the year the entity gained and which it lost. A month with no
 * snapshot keeps a gap, because no recorded earnings cannot be
 * told apart from a zero on this axis.
 *
 * @param byMonth - The snapshots of the year, grouped and
 *   ordered by calendar month.
 *
 * @returns The monthly earnings chart model.
 */
export function BuildMonthlyEarningsChart(
  byMonth: ReadonlyMap<number, PerformanceSnapshot[]>,
  year: number,
  labels: AnnualChartLabels,
  scope: string
): EntityChartModel {
  return {
    id: ChartId(scope, "annual-earnings"),
    title: labels.EARNINGS_TITLE,
    description: labels.EARNINGS_DESCRIPTION,
    kind: "bar",
    series: BuildEarningsSeries(labels),
    points: Array.from({ length: MONTH_COUNT }, (_, month) => {
      const SNAPSHOTS = byMonth.get(month)

      return {
        label: FormatMonthLabel(year, month),
        values: {
          earnings:
            SNAPSHOTS && SNAPSHOTS.length > 0
              ? SNAPSHOTS.reduce(
                  (sum, snapshot) =>
                    sum + ToAmount(snapshot.earnings),
                  0
                )
              : null,
        },
      }
    }),
  }
}
