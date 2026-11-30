/**
 * @summary
 * Builds the entity performance patrimony chart model.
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
import { BuildPerformancePatrimonySeries } from "./entity-performance-chart-series.helper"

/**
 * @summary
 * Builds the patrimony chart of an entity detail screen.
 *
 * @remarks
 * Plots the closing patrimony of every snapshot of the window
 * as
 * a filled area and anchors it to the snapshot the window
 * opened
 * at, so the reader sees the gain of the period without having
 * to remember the previous value.
 *
 * @param snapshots - The snapshots inside the window.
 * @param opening - The snapshot before the window opens, or
 *                  `null` when the window starts at the first
 *                  snapshot.
 * @param labels - The copy of the performance section.
 * @param scope - Id prefix of the owning screen.
 *
 * @returns The patrimony chart model.
 *
 * @example
 * const MODEL = BuildPatrimonyChart(WINDOW.inWindow, WINDOW.opening);
 */
export function BuildPatrimonyChart(
  snapshots: readonly PerformanceSnapshot[],
  opening: PerformanceSnapshot | null,
  labels: PerformanceChartLabels,
  scope: string
): EntityChartModel {
  const OPENING_PATRIMONY = opening
    ? ToNullableAmount(opening.patrimony)
    : null

  return {
    id: ChartId(scope, "patrimony"),
    title: labels.PATRIMONY_TITLE,
    description: labels.PATRIMONY_DESCRIPTION,
    kind: "area",
    series: BuildPerformancePatrimonySeries(labels),
    points: snapshots.map((snapshot) => ({
      label: FormatChartDay(snapshot.date),
      values: {
        patrimony: ToNullableAmount(snapshot.patrimony),
      },
    })),
    references:
      OPENING_PATRIMONY === null
        ? undefined
        : [
            {
              value: OPENING_PATRIMONY,
              label: labels.PATRIMONY_REFERENCE,
            },
          ],
  }
}
