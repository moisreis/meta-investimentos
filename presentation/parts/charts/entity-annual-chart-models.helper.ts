/**
 * @summary
 * Provides the Entity Annual Chart Models helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { EntityChartModel } from "@/presentation/parts/charts/entity-chart.types"
import type { PerformanceSnapshot } from "@/lib/performance/period-window.calculator"

import { BuildMonthlyEarningsChart } from "./entity-annual-earnings-chart.helper"
import { BuildMonthlyPatrimonyChart } from "./entity-annual-patrimony-chart.helper"
import { GroupSnapshotsByMonth } from "./entity-annual-chart-primitives.helper"
import { BuildMonthlyReturnChart } from "./entity-annual-return-chart.helper"

// Copy keys of the annual section of a detail screen. The
// constants of a route satisfy this interface, so the builder
// reads the same keys the portfolio and the position labels
// declare.
export interface AnnualChartLabels {
  EARNINGS_TITLE: string
  EARNINGS_DESCRIPTION: string
  EARNINGS_SERIES: string
  PATRIMONY_TITLE: string
  PATRIMONY_DESCRIPTION: string
  PATRIMONY_SERIES: string
  RETURN_TITLE: string
  RETURN_DESCRIPTION: string
  RETURN_SERIES: string
}

/**
 * @summary
 * Builds the annual monthly charts of an entity detail screen.
 *
 * @remarks
 * Derives the monthly earnings, patrimony and return of a
 * calendar year from the daily snapshots of the entity. Every
 * chart plots the same twelve month slots — from January to
 * December — so the months of the year line up across the three
 * charts, and a month without a snapshot keeps a gap on every
 * one of them. The three charts are independent of the selected
 * window: the year is a fixed horizon, so narrowing the date
 * range must not change what a month of the year reports.
 *
 * Returns an empty array when the year holds no snapshot, so
 * the
 * screen shows no annual section at all instead of a row of
 * empty frames.
 *
 * @param snapshots - The daily snapshots of the entity, in any
 *                    order.
 * @param year - The calendar year the charts describe.
 * @param labels - The copy of the annual section.
 * @param scope - Id prefix of the owning screen.
 *
 * @returns The annual chart models, in render order.
 *
 * @example
 * const MODELS = BuildAnnualChartModels(SNAPSHOTS, YEAR);
 */
export function BuildAnnualChartModels(
  snapshots: readonly PerformanceSnapshot[],
  year: number,
  labels: AnnualChartLabels,
  scope: string
): EntityChartModel[] {
  const BY_MONTH = GroupSnapshotsByMonth(snapshots, year)

  if (BY_MONTH.size === 0) return []

  return [
    BuildMonthlyEarningsChart(BY_MONTH, year, labels, scope),
    BuildMonthlyPatrimonyChart(BY_MONTH, year, labels, scope),
    BuildMonthlyReturnChart(BY_MONTH, year, labels, scope),
  ]
}
