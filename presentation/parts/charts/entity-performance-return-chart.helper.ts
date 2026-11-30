/**
 * @summary
 * Builds the entity performance return chart model.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type { EntityChartModel } from "@/presentation/parts/charts/entity-chart.types"
import type { PerformanceSnapshot } from "@/lib/performance/period-window.calculator"

import type { PerformanceChartLabels } from "./entity-performance-chart-models.helper"
import {
  ChartId,
  ToNullableAmount,
} from "./entity-chart-primitives.helper"
import { FormatChartDay } from "./entity-performance-chart-primitives.helper"
import { BuildPerformanceReturnSeries } from "./entity-performance-chart-series.helper"

/**
 * @summary
 * Builds the return chart of an entity detail screen.
 *
 * @remarks
 * Draws the daily return as a line over the monthly and yearly
 * returns, which the snapshots already carry accumulated from
 * their own horizon anchors. The longer horizons stay out of
 * the
 * line while they are missing, so a short window does not
 * pretend to hold a yearly return.
 *
 * @param snapshots - The snapshots inside the window.
 * @param labels - The copy of the performance section.
 * @param scope - Id prefix of the owning screen.
 *
 * @returns The return chart model.
 *
 * @example
 * const MODEL = BuildReturnChart(WINDOW.inWindow);
 */
export function BuildReturnChart(
  snapshots: readonly PerformanceSnapshot[],
  labels: PerformanceChartLabels,
  scope: string
): EntityChartModel {
  return {
    id: ChartId(scope, "return"),
    title: labels.RETURN_TITLE,
    description: labels.RETURN_DESCRIPTION,
    kind: "line",
    series: BuildPerformanceReturnSeries(labels),
    points: snapshots.map((snapshot) => ({
      label: FormatChartDay(snapshot.date),
      values: {
        returnDaily: ToNullableAmount(snapshot.returnDaily),
        returnMonthly: ToNullableAmount(snapshot.returnMonthly),
        returnYearly: ToNullableAmount(snapshot.returnYearly),
      },
    })),
  }
}
