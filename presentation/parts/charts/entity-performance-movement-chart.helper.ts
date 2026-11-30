/**
 * @summary
 * Builds the entity performance cash movement chart model.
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
import { BuildMovementSeries } from "./entity-performance-chart-series.helper"

/**
 * @summary
 * Builds the cash movement chart of an entity detail screen.
 *
 * @remarks
 * Plots the net cash flow of every day of the window, so a day
 * the user contributed reads differently from a day the entity
 * merely gained. The flow is net, so an application and a
 * redemption on the same day cancel out exactly as they do in
 * the patrimony.
 *
 * @param snapshots - The snapshots inside the window.
 * @param labels - The copy of the performance section.
 * @param scope - Id prefix of the owning screen.
 *
 * @returns The cash movement chart model.
 *
 * @example
 * const MODEL = BuildMovementChart(WINDOW.inWindow);
 */
export function BuildMovementChart(
  snapshots: readonly PerformanceSnapshot[],
  labels: PerformanceChartLabels,
  scope: string
): EntityChartModel {
  return {
    id: ChartId(scope, "movement"),
    title: labels.MOVEMENT_TITLE,
    description: labels.MOVEMENT_DESCRIPTION,
    kind: "bar",
    series: BuildMovementSeries(labels),
    points: snapshots.map((snapshot) => ({
      label: FormatChartDay(snapshot.date),
      values: {
        cashFlowNet: ToNullableAmount(snapshot.cashFlowNet),
      },
    })),
  }
}
