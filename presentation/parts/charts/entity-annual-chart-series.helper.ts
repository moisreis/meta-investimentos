/**
 * @summary
 * Provides the entity annual chart series builders.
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

import type { AnnualChartLabels } from "./entity-annual-chart-models.helper"

// Series of the monthly earnings chart, signed so a month
// that gained reads green and a month that lost reads red.
export function BuildEarningsSeries(
  labels: AnnualChartLabels
): EntityChartSeries[] {
  return [
    {
      key: "earnings",
      label: labels.EARNINGS_SERIES,
      formatValue: FormatCurrency,
      formatTick: FormatCompactCurrency,
      tone: "sign",
    },
  ]
}

// Series of the monthly patrimony chart, in **BRL**.
export function BuildAnnualPatrimonySeries(
  labels: AnnualChartLabels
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

// Series of the monthly return chart, in percent units and
// signed by direction.
export function BuildAnnualReturnSeries(
  labels: AnnualChartLabels
): EntityChartSeries[] {
  return [
    {
      key: "returnMonthly",
      label: labels.RETURN_SERIES,
      formatValue: FormatSignedPercentage,
      tone: "sign",
    },
  ]
}
