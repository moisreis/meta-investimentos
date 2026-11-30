/**
 * @summary
 * Renders the shared statement report bar chart.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import {
  G,
  Line,
  Rect,
  Svg,
  Text as SvgText,
} from "@react-pdf/renderer"
import type { ReactElement } from "react"
import { Text, View } from "@react-pdf/renderer"

import { FormatSignedPercentage } from "@/presentation/presenters/percentage.presenter"

import {
  STATEMENT_REPORT_CHART_LEGEND_STYLE,
  STATEMENT_REPORT_CHART_VALUE_STYLE,
} from "./shared-statement-report-chart-labels.constants"
import { STATEMENT_REPORT_SECTION_TITLE_STYLE } from "./shared-statement-report-section-title.constants"
import { STATEMENT_REPORT_PALETTE } from "./shared-statement-report.settings"
import { tw } from "./shared-statement-report-styles.constants"

// One named series of a bar chart.
export interface StatementReportBarSeries {
  name: string
  color: string
}

// One category of the x-axis, with one value per series.
// A `null` value leaves the slot empty instead of drawing a
// zero bar. `colors` optionally overrides the series color
// per value, which a single-series chart uses to read each
// bar on its own.
export interface StatementReportBarGroup {
  label: string
  values: (number | null)[]
  colors?: (string | null)[]
}

/**
 * @summary
 * Draws a grouped vertical bar chart, honoring negative values.
 *
 * @remarks
 * The header puts the title on the left and the series indicator
 * on the right. The baseline sits on the zero line, so a
 * negative return draws below the axis. Each bar carries its
 * value on top, rotated to read upward so it never crowds the
 * bar next to it. A 1pt neutral-900 axis line sits right above
 * the category labels, which render under the plot, outside the
 * SVG. The bars are squared off.
 */
export function StatementReportBarChart(props: {
  groups: StatementReportBarGroup[]
  series: StatementReportBarSeries[]
  legend?: StatementReportBarSeries[]
  title?: string
  formatValue?: (value: number) => string
  width?: number
  height?: number
}): ReactElement {
  const WIDTH = props.width ?? 500
  const HEIGHT = props.height ?? 170
  const PAD_LEFT = 26
  const PAD_RIGHT = 6
  const PAD_BOTTOM = 6

  const FORMAT_VALUE =
    props.formatValue ??
    ((value: number) => FormatSignedPercentage(value))

  const VALUES = props.groups.flatMap((group) =>
    group.values.filter(
      (value): value is number => value !== null
    )
  )
  const MAX = Math.max(0, ...VALUES, 1)
  const MIN = Math.min(0, ...VALUES)
  const RANGE = MAX - MIN === 0 ? 1 : MAX - MIN

  // The value labels read bottom to top above each bar, so the
  // plot reserves the longest label as headroom.
  const LONGEST_LABEL = Math.max(
    1,
    ...VALUES.filter((value) => value !== 0).map(
      (value) => FORMAT_VALUE(value).length
    )
  )
  const PAD_TOP = Math.min(
    HEIGHT - 40,
    LONGEST_LABEL *
      STATEMENT_REPORT_CHART_VALUE_STYLE.fontSize *
      0.55 +
      8
  )

  const PLOT_W = WIDTH - PAD_LEFT - PAD_RIGHT
  const PLOT_H = HEIGHT - PAD_TOP - PAD_BOTTOM

  const ToY = (value: number): number =>
    PAD_TOP + PLOT_H * ((MAX - value) / RANGE)

  const GROUP_W =
    props.groups.length === 0
      ? PLOT_W
      : PLOT_W / props.groups.length
  const SERIES_COUNT = Math.max(props.series.length, 1)
  const BAR_W = Math.min(12, (GROUP_W * 0.62) / SERIES_COUNT)
  const GAP = 1.5
  const CLUSTER_W =
    BAR_W * SERIES_COUNT + GAP * (SERIES_COUNT - 1)

  const ZERO_Y = ToY(0)

  return (
    <View>
      <View
        style={tw("flex-row items-center justify-between mb-2")}
      >
        <Text style={STATEMENT_REPORT_SECTION_TITLE_STYLE}>
          {props.title}
        </Text>
        <View style={tw("flex-row items-center gap-3")}>
          {(props.legend ?? props.series).map((item) => (
            <View
              key={item.name}
              style={tw("flex-row items-center gap-1")}
            >
              <View
                style={{
                  width: 8,
                  height: 8,
                  backgroundColor: item.color,
                }}
              />
              <Text style={STATEMENT_REPORT_CHART_LEGEND_STYLE}>
                {item.name}
              </Text>
            </View>
          ))}
        </View>
      </View>
      <Svg width={WIDTH} height={HEIGHT}>
        {/* Zero baseline. */}
        <Line
          x1={PAD_LEFT}
          y1={ZERO_Y}
          x2={WIDTH - PAD_RIGHT}
          y2={ZERO_Y}
          stroke={STATEMENT_REPORT_PALETTE.border}
          strokeWidth={1}
        />
        {/* Axis line, right above the category labels. */}
        <Line
          x1={PAD_LEFT}
          y1={HEIGHT - PAD_BOTTOM}
          x2={WIDTH - PAD_RIGHT}
          y2={HEIGHT - PAD_BOTTOM}
          stroke={STATEMENT_REPORT_PALETTE.neutral900}
          strokeWidth={1}
        />
        {props.groups.map((group, groupIndex) => {
          const GROUP_X = PAD_LEFT + GROUP_W * groupIndex
          const CLUSTER_X = GROUP_X + (GROUP_W - CLUSTER_W) / 2

          return group.values.map((value, seriesIndex) => {
            if (value === null) return null
            const X = CLUSTER_X + seriesIndex * (BAR_W + GAP)
            const Y = Math.min(ToY(value), ZERO_Y)
            const H = Math.max(
              Math.abs(ToY(value) - ZERO_Y),
              0.5
            )
            const LABEL_X =
              X +
              BAR_W / 2 +
              STATEMENT_REPORT_CHART_VALUE_STYLE.fontSize * 0.35
            const LABEL_Y = Y - 2

            return (
              <G key={`${groupIndex}-${seriesIndex}`}>
                <Rect
                  x={X}
                  y={Y}
                  width={BAR_W}
                  height={H}
                  fill={
                    group.colors?.[seriesIndex] ??
                    props.series[seriesIndex]?.color
                  }
                />
                {value !== 0 && (
                  <SvgText
                    x={LABEL_X}
                    y={LABEL_Y}
                    transform={`rotate(-90 ${LABEL_X} ${LABEL_Y})`}
                    style={{
                      fontSize:
                        STATEMENT_REPORT_CHART_VALUE_STYLE.fontSize,
                      fill: STATEMENT_REPORT_CHART_VALUE_STYLE.color,
                    }}
                    textAnchor="start"
                  >
                    {FORMAT_VALUE(value)}
                  </SvgText>
                )}
              </G>
            )
          })
        })}
      </Svg>
      <View
        style={{
          flexDirection: "row",
          width: WIDTH,
          paddingLeft: PAD_LEFT,
          paddingRight: PAD_RIGHT,
        }}
      >
        {props.groups.map((group, index) => (
          <Text
            key={`${group.label}-${index}`}
            style={[
              STATEMENT_REPORT_CHART_LEGEND_STYLE,
              {
                width: GROUP_W,
                textAlign: "center",
              },
            ]}
          >
            {group.label}
          </Text>
        ))}
      </View>
    </View>
  )
}
