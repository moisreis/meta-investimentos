/**
 * @summary
 * Renders the shared statement report donut chart.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import {
  Circle,
  G,
  Path,
  Svg,
  Text as SvgText,
} from "@react-pdf/renderer"
import type { ReactElement } from "react"

import { DescribeDonutSlice } from "./shared-statement-report-chart-geometry.helper"
import { STATEMENT_REPORT_PALETTE } from "./shared-statement-report.settings"

// One slice of a donut.
export interface StatementReportDonutSlice {
  label: string
  value: number
  color: string
}

/**
 * @summary
 * Draws a donut chart of labeled slices.
 *
 * @remarks
 * A slice without a positive value stays out of the ring, so an
 * empty distribution renders as a plain surface ring. An
 * optional `centerLabel` prints inside the hole, usually the
 * total share the slices represent.
 */
export function StatementReportDonut(props: {
  slices: StatementReportDonutSlice[]
  size?: number
  centerLabel?: string
}): ReactElement {
  const SIZE = props.size ?? 150
  const CX = SIZE / 2
  const CY = SIZE / 2
  const R_OUTER = SIZE / 2 - 4
  const R_INNER = R_OUTER * 0.58

  const POSITIVE = props.slices.filter(
    (slice) => slice.value > 0
  )
  const TOTAL = POSITIVE.reduce(
    (sum, slice) => sum + slice.value,
    0
  )

  let angle = -90
  const PATHS: ReactElement[] = []

  if (TOTAL > 0) {
    POSITIVE.forEach((slice, index) => {
      const SWEEP = (slice.value / TOTAL) * 360
      const START = angle
      const END = angle + SWEEP
      angle = END

      // A slice that fills the whole ring starts and ends on
      // the same point, so its arc has nothing to draw. Draw
      // the band as a full circle instead of a disappearing
      // ring segment.
      if (SWEEP >= 359.999) {
        PATHS.push(
          <Circle
            key={`${slice.label}-${index}`}
            cx={CX}
            cy={CY}
            r={(R_OUTER + R_INNER) / 2}
            stroke={slice.color}
            strokeWidth={R_OUTER - R_INNER}
            fill="none"
          />
        )
        return
      }

      PATHS.push(
        <Path
          key={`${slice.label}-${index}`}
          d={DescribeDonutSlice(
            CX,
            CY,
            R_OUTER,
            R_INNER,
            START,
            END
          )}
          fill={slice.color}
          stroke={STATEMENT_REPORT_PALETTE.background}
          strokeWidth={1}
        />
      )
    })
  } else {
    PATHS.push(
      <Circle
        key="empty"
        cx={CX}
        cy={CY}
        r={(R_OUTER + R_INNER) / 2}
        stroke={STATEMENT_REPORT_PALETTE.surface}
        strokeWidth={R_OUTER - R_INNER}
        fill="none"
      />
    )
  }

  return (
    <Svg width={SIZE} height={SIZE}>
      <G>{PATHS}</G>
      {props.centerLabel !== undefined && (
        <SvgText
          x={CX}
          y={CY + SIZE * 0.03}
          style={{
            fontSize: 11,
            fontWeight: 400,
            fill: STATEMENT_REPORT_PALETTE.foreground,
          }}
          textAnchor="middle"
        >
          {props.centerLabel}
        </SvgText>
      )}
    </Svg>
  )
}
