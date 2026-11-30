/**
 * @summary
 * Renders the shared statement report horizontal bars chart.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-28
 */

import { Text, View } from "@react-pdf/renderer"
import type { ReactElement } from "react"

import {
  STATEMENT_REPORT_CHART_CATEGORY_STYLE,
  STATEMENT_REPORT_CHART_VALUE_STYLE,
} from "./shared-statement-report-chart-labels.constants"
import { tw } from "./shared-statement-report-styles.constants"

// One row of a horizontal bar chart.
export interface StatementReportBarRow {
  label: string
  value: number
  color: string
  // Display value shown at the end of the row.
  display: string
}

/**
 * @summary
 * Draws a list of horizontal bars.
 *
 * @remarks
 * Every row prints its label above the track and its value at
 * the end of the track. Bar widths are relative to the largest
 * value, so a table of shares reads at a glance.
 */
export function StatementReportHorizontalBars(props: {
  rows: StatementReportBarRow[]
}): ReactElement {
  const MAX = Math.max(
    ...props.rows.map((row) => Math.abs(row.value)),
    1
  )

  return (
    <View style={tw("flex-col gap-3")}>
      {props.rows.map((row, index) => (
        <View key={`${row.label}-${index}`}>
          <View style={tw("flex-row justify-between mb-1")}>
            <Text style={STATEMENT_REPORT_CHART_CATEGORY_STYLE}>
              {row.label}
            </Text>
            <Text style={STATEMENT_REPORT_CHART_VALUE_STYLE}>
              {row.display}
            </Text>
          </View>
          <View
            style={[
              tw("bg-track"),
              {
                height: 9,
                width: "300px",
                borderRadius: 0,
              },
            ]}
          >
            <View
              style={{
                height: 9,
                borderRadius: 0,
                backgroundColor: row.color,
                width: `${Math.max(
                  (Math.abs(row.value) / MAX) * 100,
                  0
                )}%`,
              }}
            />
          </View>
        </View>
      ))}
    </View>
  )
}
