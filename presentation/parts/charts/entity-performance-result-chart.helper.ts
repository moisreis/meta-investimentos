/**
 * @summary
 * Builds the entity performance result chart model.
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
import { BuildResultSeries } from "./entity-performance-chart-series.helper"

/**
 * @summary
 * Builds the daily result chart of an entity detail screen.
 *
 * @remarks
 * Plots the earnings of the market of every day of the window,
 * signed by direction. Reads next to the cash movement chart to
 * tell a gain apart from a contribution: the two series live on
 * their own scales on purpose, because the first application is
 * orders of magnitude larger than a day of market movement and
 * a
 * shared axis would flatten every bar to a pixel.
 *
 * @param snapshots - The snapshots inside the window.
 * @param labels - The copy of the performance section.
 * @param scope - Id prefix of the owning screen.
 *
 * @returns The daily result chart model.
 *
 * @example
 * const MODEL = BuildResultChart(WINDOW.inWindow);
 */
export function BuildResultChart(
  snapshots: readonly PerformanceSnapshot[],
  labels: PerformanceChartLabels,
  scope: string
): EntityChartModel {
  return {
    id: ChartId(scope, "result"),
    title: labels.RESULT_TITLE,
    description: labels.RESULT_DESCRIPTION,
    kind: "bar",
    series: BuildResultSeries(labels),
    points: snapshots.map((snapshot) => ({
      label: FormatChartDay(snapshot.date),
      values: {
        earnings: ToNullableAmount(snapshot.earnings),
      },
    })),
  }
}
