/**
 * @summary
 * Provides the entity performance chart series builders.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type { EntityChartSeries } from "@/presentation/parts/charts/entity-chart.types"
import {
  FormatCompactCurrency,
  FormatCurrency,
} from "@/presentation/presenters/currency.presenter"
import { FormatSignedPercentage } from "@/presentation/presenters/percentage.presenter"

import type { PerformanceChartLabels } from "./entity-performance-chart-models.helper"

// Series of the patrimony chart, in **BRL**.
export function BuildPerformancePatrimonySeries(
  labels: PerformanceChartLabels
): EntityChartSeries[] {
  return [
    {
      key: "patrimony",
      label: labels.PATRIMONY_SERIES,
      formatValue: FormatCurrency,
      formatTick: FormatCompactCurrency,
    },
  ]
}

// Series of the daily result chart. Takes a `sign` tone so a
// day that earned reads green and a day that lost reads red.
export function BuildResultSeries(
  labels: PerformanceChartLabels
): EntityChartSeries[] {
  return [
    {
      key: "earnings",
      label: labels.RESULT_SERIES_EARNINGS,
      formatValue: FormatCurrency,
      formatTick: FormatCompactCurrency,
      tone: "sign",
    },
  ]
}

// Series of the cash movement chart, also signed, so an
// application reads against a redemption at a glance.
export function BuildMovementSeries(
  labels: PerformanceChartLabels
): EntityChartSeries[] {
  return [
    {
      key: "cashFlowNet",
      label: labels.MOVEMENT_SERIES_CASH_FLOW,
      formatValue: FormatCurrency,
      formatTick: FormatCompactCurrency,
      tone: "sign",
    },
  ]
}

// Series of the return chart, in percent units. The longer
// horizons are nullable in the snapshot, so they render as a
// gap until the window is long enough to hold them.
export function BuildPerformanceReturnSeries(
  labels: PerformanceChartLabels
): EntityChartSeries[] {
  return [
    {
      key: "returnDaily",
      label: labels.RETURN_SERIES_DAILY,
      formatValue: FormatSignedPercentage,
    },
    {
      key: "returnMonthly",
      label: labels.RETURN_SERIES_MONTHLY,
      formatValue: FormatSignedPercentage,
    },
    {
      key: "returnYearly",
      label: labels.RETURN_SERIES_YEARLY,
      formatValue: FormatSignedPercentage,
    },
  ]
}
