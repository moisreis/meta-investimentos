/**
 * @summary
 * Renders the shared statement report gauge chart.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import {
  Line,
  Path,
  Svg,
  Text as SvgText,
} from "@react-pdf/renderer"
import type { ReactElement } from "react"

import { FormatUnsignedPercentage } from "@/presentation/presenters/percentage.presenter"

import { STATEMENT_REPORT_CHART_VALUE_STYLE } from "./shared-statement-report-chart-labels.constants"
import { DescribeDonutSlice } from "./shared-statement-report-chart-geometry.helper"
import {
  STATEMENT_REPORT_COPY,
  STATEMENT_REPORT_PALETTE,
} from "./shared-statement-report.settings"

/**
 * @summary
 * Draws a semicircular speedometer for a 0–200% scale.
 *
 * @remarks
 * The dial is a filled ring that runs from the left end to the
 * right end over the top, so the reading reads like a needle
 * sweeping the scale. The value fills the ring against the full
 * scale and the remainder stays on the track tone. A divider
 * caps the 100% mark at the top, splitting the below-target half
 * from the above-target half. A value without a reading leaves
 * the ring empty and prints a dash. The value sits in the middle
 * of the dial and the two scale ends print their own bound.
 */
export function StatementReportGauge(props: {
  value: number | null
  max?: number
  width?: number
  height?: number
}): ReactElement {
  const MAX = props.max ?? 200
  const WIDTH = props.width ?? 340
  const HEIGHT = props.height ?? 196
  // The ring is a thin band around the dial, so the reading
  // fills the middle instead of being swallowed by the band.
  const RING_THICKNESS = 20
  const CX = WIDTH / 2
  const CY = HEIGHT - 24
  const R_OUTER = Math.min(WIDTH / 2 - 14, CY - 14)
  const R_INNER = Math.max(R_OUTER - RING_THICKNESS, 0)

  const VALUE = Math.max(0, Math.min(props.value ?? 0, MAX))
  const RATIO = MAX === 0 ? 0 : VALUE / MAX

  const START = 180
  const END = 180 - 180 * RATIO

  // The portfolio reads amber while it sits below the
  // target and blue once it meets or beats it. A missing
  // target has no direction to signal, so it stays blue.
  const TONE =
    props.value !== null && props.value < 100
      ? STATEMENT_REPORT_PALETTE.brandYellow
      : STATEMENT_REPORT_PALETTE.brandBlue

  const TRACK = DescribeDonutSlice(
    CX,
    CY,
    R_OUTER,
    R_INNER,
    180,
    0
  )
  const FOREGROUND =
    props.value === null || RATIO <= 0.005
      ? null
      : DescribeDonutSlice(CX, CY, R_OUTER, R_INNER, START, END)

  return (
    <Svg width={WIDTH} height={HEIGHT}>
      <Path d={TRACK} fill={STATEMENT_REPORT_PALETTE.border} />
      {FOREGROUND !== null && (
        <Path d={FOREGROUND} fill={TONE} />
      )}
      {/* White divider at the 100% mark, the top of the dial. */}
      <Line
        x1={CX}
        y1={CY - R_OUTER}
        x2={CX}
        y2={CY - R_INNER}
        stroke={STATEMENT_REPORT_PALETTE.background}
        strokeWidth={2}
      />
      <SvgText
        x={CX}
        y={CY - 20}
        style={{ fontSize: 24, fill: TONE }}
        textAnchor="middle"
      >
        {props.value === null
          ? STATEMENT_REPORT_COPY.unavailable
          : FormatUnsignedPercentage(props.value)}
      </SvgText>
      <SvgText
        x={CX - R_OUTER}
        y={CY + 18}
        style={{
          fontSize: STATEMENT_REPORT_CHART_VALUE_STYLE.fontSize,
          fill: STATEMENT_REPORT_CHART_VALUE_STYLE.color,
        }}
        textAnchor="start"
      >
        {FormatUnsignedPercentage(0)}
      </SvgText>
      <SvgText
        x={CX + R_OUTER}
        y={CY + 18}
        style={{
          fontSize: STATEMENT_REPORT_CHART_VALUE_STYLE.fontSize,
          fill: STATEMENT_REPORT_CHART_VALUE_STYLE.color,
        }}
        textAnchor="end"
      >
        {FormatUnsignedPercentage(MAX)}
      </SvgText>
    </Svg>
  )
}
