/**
 * @summary
 * Builds the entity annual patrimony chart model.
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
  ReadClosingSnapshot,
} from "./entity-annual-chart-primitives.helper"
import {
  ChartId,
  ToNullableAmount,
} from "./entity-chart-primitives.helper"
import { BuildAnnualPatrimonySeries } from "./entity-annual-chart-series.helper"

/**
 * @summary
 * Builds the monthly patrimony chart of an entity detail screen.
 *
 * @remarks
 * Plots the closing patrimony of each calendar month of the year
 * as a filled area, so the reader sees the size of the entity
 * settle month by month. A month with no snapshot keeps a gap,
 * because the closing value of a month the entity was not
 * measured in cannot be invented.
 *
 * @param byMonth - The snapshots of the year, grouped and
 *   ordered by calendar month.
 *
 * @returns The monthly patrimony chart model.
 */
export function BuildMonthlyPatrimonyChart(
  byMonth: ReadonlyMap<number, PerformanceSnapshot[]>,
  year: number,
  labels: AnnualChartLabels,
  scope: string
): EntityChartModel {
  return {
    id: ChartId(scope, "annual-patrimony"),
    title: labels.PATRIMONY_TITLE,
    description: labels.PATRIMONY_DESCRIPTION,
    kind: "area",
    series: BuildAnnualPatrimonySeries(labels),
    points: Array.from({ length: MONTH_COUNT }, (_, month) => {
      const CLOSING = ReadClosingSnapshot(byMonth, month)

      return {
        label: FormatMonthLabel(year, month),
        values: {
          patrimony: CLOSING
            ? ToNullableAmount(CLOSING.patrimony)
            : null,
        },
      }
    }),
  }
}
