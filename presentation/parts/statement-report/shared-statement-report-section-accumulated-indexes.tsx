/**
 * @summary
 * Renders the Shared Statement Report Section Accumulated
 * Indexes UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Text, View } from "@react-pdf/renderer"
import type { ReactElement } from "react"

import {
  FormatSignedPercentage,
  FormatUnsignedPercentage,
} from "@/presentation/presenters/percentage.presenter"
import type { StatementReportAccumulatedIndexRow } from "@/services/statement/report/statement-report.types"

import { StatementReportHorizontalBars } from "./shared-statement-report-horizontal-bars"
import { STATEMENT_REPORT_SECTION_TITLE_STYLE } from "./shared-statement-report-section-title.constants"
import {
  STATEMENT_REPORT_COPY,
  STATEMENT_REPORT_PALETTE,
} from "./shared-statement-report.settings"
import { tw } from "./shared-statement-report-styles.constants"

/**
 * @summary
 * Renders the accumulated index comparison of the year.
 *
 * @remarks
 * Shows the accumulated rate of the portfolio, the meta and the
 * reference indexes as horizontal bars. The portfolio row reads
 * its share of the meta, and every tracked index row reads the
 * share of the meta the index captured, so a bar always states
 * what it was measured against. The portfolio keeps the brand
 * green and the meta the brand blue, so the two anchor rows
 * never change tone.
 *
 * @param rows - The accumulated index rows.
 */
export function AccumulatedIndexesSection(props: {
  rows: StatementReportAccumulatedIndexRow[]
}): ReactElement {
  const ROWS = props.rows.map((row, index) => {
    const VALUE = Number.parseFloat(row.rate ?? "")
    return {
      label: row.name,
      value: Number.isFinite(VALUE) ? VALUE : 0,
      color: PickColor(row.name, index),
      display:
        row.rate === null
          ? STATEMENT_REPORT_COPY.unavailable
          : FormatShareCaption(
              row.rate,
              row.share,
              row.shareLabel
            ),
    }
  })

  return (
    <View style={tw("mt-8")}>
      <Text style={STATEMENT_REPORT_SECTION_TITLE_STYLE}>
        {STATEMENT_REPORT_COPY.accumulatedIndexesTitle}
      </Text>
      <View style={tw("mt-2")}>
        <StatementReportHorizontalBars rows={ROWS} />
      </View>
    </View>
  )
}

function FormatShareCaption(
  rate: string,
  share: string | null,
  shareLabel: string
): string {
  const CAPTION = FormatSignedPercentage(rate)
  if (share === null) return CAPTION
  return `${CAPTION} · ${FormatUnsignedPercentage(
    share
  )} ${shareLabel}`
}

function PickColor(name: string, index: number): string {
  if (name === STATEMENT_REPORT_COPY.portfolioLabel) {
    return STATEMENT_REPORT_PALETTE.primary
  }
  if (name === STATEMENT_REPORT_COPY.metaLabel) {
    return STATEMENT_REPORT_PALETTE.brandBlue
  }
  return index % 2 === 0
    ? STATEMENT_REPORT_PALETTE.brandPurple
    : STATEMENT_REPORT_PALETTE.subdued
}
