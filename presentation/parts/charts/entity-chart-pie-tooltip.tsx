/**
 * @summary
 * Renders the Entity Chart Pie Tooltip UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import type { TooltipValueType } from "recharts"

import {
  ENTITY_CHART_NO_VALUE,
  EntityChartTooltipRow,
  ReadTooltipNumber,
} from "./entity-chart-overlay"
import type { EntityChartSlice } from "./entity-chart-pie.helper"
import { ResolveSeriesColor } from "./entity-chart-colors.helper"
import type { EntityChartSeries } from "./entity-chart.types"

interface EntityChartPieTooltipItem {
  // Slice name, read from `nameKey`.
  name?: unknown
  // Slice value, read from `dataKey`.
  value?: TooltipValueType
}

interface EntityChartPieTooltipProps {
  // Extra props injected by recharts when a slice is active.
  active?: boolean
  // The active slice payload, one entry per slice under the
  // cursor.
  payload?: readonly EntityChartPieTooltipItem[]
  // The first series of the chart, which owns the slice
  // values and their formatter.
  series: EntityChartSeries | undefined
  // The slices of the ring, used to resolve the color of each
  // active slice by its name.
  slices: readonly EntityChartSlice[]
}

/**
 * @summary
 * Renders the tooltip of a pie chart.
 *
 * @remarks
 * The shared tooltip resolves entries by a series key, but a
 * ring hands recharts the slice **name** — a fund or a bank, not
 * a series key — so it cannot describe a slice here. This
 * tooltip looks the slice up by its name in the same list the
 * ring was drawn from, which gives it the slice color and the
 * series formatter without ever duplicating the number logic.
 *
 * A slice that is not found falls back to the first palette
 * color and keeps its name, so a name never reaches the screen
 * without a label or a format.
 *
 * @param props - Props of the pie tooltip.
 *
 * @returns The pie tooltip, or `null` while no slice is
 *   active.
 */
export function EntityChartPieTooltip({
  active,
  payload,
  series,
  slices,
}: EntityChartPieTooltipProps) {
  if (!active || !payload?.length || !series) return null

  return (
    <div className="grid min-w-32 items-start gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl">
      {payload.map((item) => {
        const NAME =
          typeof item.name === "string" ? item.name : ""
        const INDEX = slices.findIndex(
          (slice) => slice.name === NAME
        )
        const NUMBER = ReadTooltipNumber(item.value)

        return (
          <EntityChartTooltipRow
            key={`${NAME}-${INDEX}`}
            color={ResolveSeriesColor(INDEX < 0 ? 0 : INDEX)}
            label={NAME}
            value={
              NUMBER === null
                ? ENTITY_CHART_NO_VALUE
                : series.formatValue(NUMBER)
            }
          />
        )
      })}
    </div>
  )
}
