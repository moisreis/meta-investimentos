/**
 * @summary
 * Renders the Entity Chart UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Label,
  Line,
  LineChart,
  Pie,
  PieChart,
  ReferenceLine,
  XAxis,
  YAxis,
} from "recharts"

import { cn } from "cn"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
} from "@/presentation/ui/chart"

import { ResolveValueAxisWidth } from "./entity-chart-axis.helper"
import {
  ENTITY_CHART_PIE_INNER_RADIUS,
  ENTITY_CHART_PIE_OUTER_RADIUS,
  ENTITY_CHART_PIE_TOTAL_ANGLE,
  ENTITY_CHART_REFERENCE_COLOR,
} from "./entity-chart.constants"
import {
  BuildChartConfig,
  ResolveColumnFill,
  ResolveSeriesColor,
} from "./entity-chart-colors.helper"
import {
  ENTITY_CHART_NO_VALUE,
  ENTITY_CHART_PLOT_HEIGHT,
  EntityChartLegend,
  EntityChartTooltip,
} from "./entity-chart-overlay"
import {
  BuildPieSlices,
  ReadPieCenter,
  SumPieSlices,
} from "./entity-chart-pie.helper"
import { PieCenterTotal } from "./entity-chart-pie-center"
import { EntityChartPieTooltip } from "./entity-chart-pie-tooltip"
import { FlattenChartPoints } from "./entity-chart-points.helper"
import { EntityHorizontalBars } from "./entity-horizontal-bars"
import type { EntityChartModel } from "./entity-chart.types"

export interface EntityChartProps {
  // The chart resolved by the route.
  model: EntityChartModel
}

/**
 * @summary
 * Draws an entity chart from its resolved model.
 *
 * @remarks
 * Mounts the recharts root that matches the kind of the model —
 * area, line, bar or pie — over the shared grid, tooltip and
 * legend of `presentation/ui/chart`, and colors every series
 * from the shared `--chart-*` ramp through the built config. A
 * `sign` tone series additionally recolors each column by the
 * sign of its own value, and a reference line anchors the series
 * to a baseline.
 *
 * The four kinds differ in the axes they mount, not in the way
 * they read the model: a `pie` chart swaps the category axis for
 * a ring of one slice per point, colors each slice by its own
 * position in the ramp, and states the total of the ring in the
 * center. Every other kind keeps the shared axes, the shared
 * config legend and the reference lines. All four kinds share
 * the same plot height so they fit exactly inside
 * `EntityChartCard`.
 *
 * Nothing here knows what is plotted: the route hands over a
 * model built from its own records, so the same chart draws the
 * patrimony of a portfolio, the quota of a position and any
 * series added later. A model with no point renders nothing
 * instead of an empty frame.
 *
 * @param props - Props of the entity chart.
 *
 * @returns The chart, or `null` when the model has no point.
 *
 * @example
 * <EntityChart model={MODEL} />
 */
function EntityChart({ model }: EntityChartProps) {
  const CONFIG = React.useMemo(
    () => BuildChartConfig(model.series),
    [model.series]
  )

  const DATA = React.useMemo(
    () => FlattenChartPoints(model.points),
    [model.points]
  )

  if (model.points.length === 0) return null

  const AXIS_SERIES = model.series[0]
  const FORMAT_TICK =
    AXIS_SERIES?.formatTick ?? AXIS_SERIES?.formatValue
  const Y_AXIS_WIDTH = ResolveValueAxisWidth(
    AXIS_SERIES,
    model.points
  )
  const GRADIENT_ID = `entity-chart-fill-${model.id}`

  const AXES = (
    <React.Fragment>
      <CartesianGrid vertical={false} />

      <XAxis
        dataKey="label"
        tickLine={false}
        axisLine={false}
        tickMargin={8}
        minTickGap={20}
        interval="preserveStartEnd"
      />

      <YAxis
        width={Y_AXIS_WIDTH}
        tickLine={false}
        axisLine={false}
        tickMargin={4}
        tickFormatter={
          FORMAT_TICK
            ? (value: number) => FORMAT_TICK(value)
            : undefined
        }
      />
    </React.Fragment>
  )

  const REFERENCES = model.references?.map((reference) => (
    <ReferenceLine
      key={`${model.id}-${reference.label}`}
      y={reference.value}
      stroke={ENTITY_CHART_REFERENCE_COLOR}
      strokeDasharray="4 4"
      label={{
        value: reference.label,
        position: "insideTopRight",
        fill: ENTITY_CHART_REFERENCE_COLOR,
        fontSize: 10,
      }}
    />
  ))

  const TOOLTIP = <EntityChartTooltip series={model.series} />

  const LEGEND = <EntityChartLegend series={model.series} />

  if (model.kind === "pie") {
    const SLICES = BuildPieSlices(AXIS_SERIES, model.points)
    const TOTAL = SumPieSlices(SLICES)

    const LEGEND_ITEMS = SLICES.map((slice, index) => ({
      key: slice.name,
      name: slice.name,
      color: ResolveSeriesColor(index),
      value: String(slice.value),
      payload: {
        fill: ResolveSeriesColor(index),
        value: String(slice.value),
      },
    }))

    return (
      <ChartContainer
        id={model.id}
        config={CONFIG}
        className={cn(
          "aspect-auto w-full",
          ENTITY_CHART_PLOT_HEIGHT
        )}
      >
        <PieChart
          margin={{ top: 8, right: 8, bottom: 8, left: 8 }}
        >
          <Pie
            data={SLICES}
            dataKey="value"
            nameKey="name"
            innerRadius={ENTITY_CHART_PIE_INNER_RADIUS}
            outerRadius={ENTITY_CHART_PIE_OUTER_RADIUS}
            startAngle={90}
            endAngle={-ENTITY_CHART_PIE_TOTAL_ANGLE}
            paddingAngle={2}
            strokeWidth={0}
            isAnimationActive={false}
          >
            {SLICES.map((slice, index) => (
              <Cell
                key={`${model.id}-${slice.name}-${index}`}
                fill={ResolveSeriesColor(index)}
              />
            ))}

            <Label
              position="center"
              content={({ viewBox }) => (
                <PieCenterTotal
                  center={ReadPieCenter(viewBox)}
                  total={
                    AXIS_SERIES
                      ? AXIS_SERIES.formatValue(TOTAL)
                      : ENTITY_CHART_NO_VALUE
                  }
                  label={model.centerLabel}
                />
              )}
            />
          </Pie>

          <ChartTooltip
            content={
              <EntityChartPieTooltip
                slices={SLICES}
                series={AXIS_SERIES}
              />
            }
          />

          <ChartLegend
            content={
              <ChartLegendContent
                payload={LEGEND_ITEMS}
                verticalAlign="bottom"
              />
            }
          />
        </PieChart>
      </ChartContainer>
    )
  }

  if (model.kind === "bar") {
    return (
      <ChartContainer
        id={model.id}
        config={CONFIG}
        className={cn(
          "aspect-auto w-full",
          ENTITY_CHART_PLOT_HEIGHT
        )}
      >
        <BarChart
          data={DATA}
          margin={{ left: 0, right: 8, top: 8 }}
        >
          {AXES}
          {REFERENCES}
          {model.series.map((series, index) => (
            <Bar
              key={series.key}
              dataKey={series.key}
              name={series.key}
              fill={ResolveSeriesColor(index, series)}
              maxBarSize={28}
              radius={[4, 4, 0, 0]}
            >
              {model.points.map((point, pointIndex) => (
                <Cell
                  key={`${series.key}-${point.label}-${pointIndex}`}
                  fill={ResolveColumnFill(
                    series,
                    index,
                    point.values[series.key] ?? null
                  )}
                />
              ))}
            </Bar>
          ))}
          {TOOLTIP}
          {LEGEND}
        </BarChart>
      </ChartContainer>
    )
  }

  if (model.kind === "horizontal-bar") {
    return <EntityHorizontalBars model={model} />
  }

  if (model.kind === "line") {
    return (
      <ChartContainer
        id={model.id}
        config={CONFIG}
        className={cn(
          "aspect-auto w-full",
          ENTITY_CHART_PLOT_HEIGHT
        )}
      >
        <LineChart
          data={DATA}
          margin={{ left: 0, right: 8, top: 8 }}
        >
          {AXES}
          {REFERENCES}
          {model.series.map((series, index) => (
            <Line
              key={series.key}
              type="monotone"
              dataKey={series.key}
              name={series.key}
              stroke={ResolveSeriesColor(index, series)}
              strokeWidth={2}
              dot={false}
              activeDot={{ r: 4 }}
              connectNulls={false}
            />
          ))}
          {TOOLTIP}
          {LEGEND}
        </LineChart>
      </ChartContainer>
    )
  }

  return (
    <ChartContainer
      id={model.id}
      config={CONFIG}
      className={cn(
        "aspect-auto w-full",
        ENTITY_CHART_PLOT_HEIGHT
      )}
    >
      <AreaChart
        data={DATA}
        margin={{ left: 0, right: 8, top: 8 }}
      >
        <defs>
          <linearGradient
            id={GRADIENT_ID}
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="5%"
              stopColor={ResolveSeriesColor(0, AXIS_SERIES)}
              stopOpacity={0.35}
            />
            <stop
              offset="95%"
              stopColor={ResolveSeriesColor(0, AXIS_SERIES)}
              stopOpacity={0.02}
            />
          </linearGradient>
        </defs>

        {AXES}
        {REFERENCES}
        {model.series.map((series, index) => (
          <Area
            key={series.key}
            type="monotone"
            dataKey={series.key}
            name={series.key}
            stroke={ResolveSeriesColor(index, series)}
            strokeWidth={2}
            fill={index === 0 ? `url(#${GRADIENT_ID})` : "none"}
            fillOpacity={1}
            dot={false}
            activeDot={{ r: 4 }}
            connectNulls={false}
          />
        ))}
        {TOOLTIP}
        {LEGEND}
      </AreaChart>
    </ChartContainer>
  )
}

export { EntityChart }
