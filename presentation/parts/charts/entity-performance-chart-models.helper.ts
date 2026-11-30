/**
 * @summary
 * Provides the Entity Performance Chart Models helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { DateRange } from "react-day-picker"

import type { EntityChartModel } from "@/presentation/parts/charts/entity-chart.types"
import { ResolvePeriodWindow } from "@/lib/performance/period-window.calculator"
import type { PerformanceSnapshot } from "@/lib/performance/period-window.calculator"

import { BuildMovementChart } from "./entity-performance-movement-chart.helper"
import { BuildPatrimonyChart } from "./entity-performance-patrimony-chart.helper"
import { BuildReturnChart } from "./entity-performance-return-chart.helper"
import { BuildResultChart } from "./entity-performance-result-chart.helper"

// Copy keys of the performance section of a detail screen.
// The constants of a route satisfy this interface, so the
// builder reads the same keys the portfolio and the position
// labels declare.
export interface PerformanceChartLabels {
  PATRIMONY_TITLE: string
  PATRIMONY_DESCRIPTION: string
  PATRIMONY_SERIES: string
  PATRIMONY_REFERENCE: string
  RETURN_TITLE: string
  RETURN_DESCRIPTION: string
  RETURN_SERIES_DAILY: string
  RETURN_SERIES_MONTHLY: string
  RETURN_SERIES_YEARLY: string
  RESULT_TITLE: string
  RESULT_DESCRIPTION: string
  RESULT_SERIES_EARNINGS: string
  MOVEMENT_TITLE: string
  MOVEMENT_DESCRIPTION: string
  MOVEMENT_SERIES_CASH_FLOW: string
}

/**
 * @summary
 * Builds the performance charts of an entity detail screen.
 *
 * @remarks
 * Clamps the snapshot series to the selected `[from, to]`
 * window
 * through the shared period window calculator — the same one
 * the
 * summary and the chained returns read — and derives the
 * patrimony, the return, the daily result and the cash movement
 * charts from real registry data. Because every chart and every
 * block is fed by one window, a number a chart shows can never
 * disagree with the summary above it. Returns an empty array
 * when the window holds no snapshot, so the screen shows no
 * chart at all instead of an empty frame.
 *
 * @param snapshots - The daily snapshots of the entity, in any
 *                    order.
 * @param dateRange - The selected window. Days fall back to the
 *                    earliest and latest snapshot when omitted.
 * @param labels - The copy of the performance section.
 * @param scope - Id prefix of the owning screen.
 *
 * @returns The chart models, in render order.
 *
 * @example
 * const MODELS = BuildPerformanceChartModels(SNAPSHOTS, RANGE);
 */
export function BuildPerformanceChartModels(
  snapshots: readonly PerformanceSnapshot[],
  dateRange: DateRange | undefined,
  labels: PerformanceChartLabels,
  scope: string
): EntityChartModel[] {
  const WINDOW = ResolvePeriodWindow(
    snapshots,
    dateRange?.from ?? null,
    dateRange?.to ?? null
  )

  if (WINDOW.inWindow.length === 0) return []

  return [
    BuildPatrimonyChart(
      WINDOW.inWindow,
      WINDOW.opening,
      labels,
      scope
    ),
    BuildReturnChart(WINDOW.inWindow, labels, scope),
    BuildResultChart(WINDOW.inWindow, labels, scope),
    BuildMovementChart(WINDOW.inWindow, labels, scope),
  ]
}
