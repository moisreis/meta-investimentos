/**
 * @summary
 * Builds the entity annual return chart model.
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
} from "./entity-annual-chart-primitives.helper"
import {
  ChartId,
  ToNullableAmount,
} from "./entity-chart-primitives.helper"
import { BuildChainedMonthReturn } from "./entity-annual-chart-return.helper"
import { BuildAnnualReturnSeries } from "./entity-annual-chart-series.helper"

/**
 * @summary
 * Builds the monthly return chart of an entity detail screen.
 *
 * @remarks
 * Plots the chained month return of each calendar month of the
 * year, signed by direction, so the reader sees which months
 * carried the year. The month return is rebuilt from the exact
 * daily growth factors of the balances, never from the stored
 * two-decimal monthly figures, so a plotted month matches the
 * summary and the statement report to the cent. A
 * single-snapshot month falls back to its stored month return
 * and a month with no snapshot keeps a gap, because the horizon
 * needs at least two snapshots to chain.
 *
 * @param byMonth - The snapshots of the year, grouped and
 *   ordered by calendar month.
 *
 * @returns The monthly return chart model.
 */
export function BuildMonthlyReturnChart(
  byMonth: ReadonlyMap<number, PerformanceSnapshot[]>,
  year: number,
  labels: AnnualChartLabels,
  scope: string
): EntityChartModel {
  return {
    id: ChartId(scope, "annual-return"),
    title: labels.RETURN_TITLE,
    description: labels.RETURN_DESCRIPTION,
    kind: "bar",
    series: BuildAnnualReturnSeries(labels),
    points: Array.from({ length: MONTH_COUNT }, (_, month) => {
      const SNAPSHOTS = byMonth.get(month)
      const CLOSING =
        SNAPSHOTS && SNAPSHOTS.length > 0
          ? SNAPSHOTS[SNAPSHOTS.length - 1]
          : null
      const CHAINED = BuildChainedMonthReturn(SNAPSHOTS, CLOSING)

      return {
        label: FormatMonthLabel(year, month),
        values: {
          returnMonthly: ToNullableAmount(CHAINED),
        },
      }
    }),
  }
}
