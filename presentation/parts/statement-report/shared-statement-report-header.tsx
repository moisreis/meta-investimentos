/**
 * @summary
 * Renders the Shared Statement Report Header UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Text, View } from "@react-pdf/renderer"
import type { ReactElement } from "react"

import type { StatementReportData } from "@/services/statement/report/statement-report.types"

import { FormatMonthYear } from "@/presentation/presenters/date.presenter"

import { tw } from "./shared-statement-report-styles.constants"

/**
 * @summary
 * Renders the running header stamped on pages after the cover.
 *
 * @remarks
 * Stays pinned to the top margin so every content page
 * identifies the institution, portfolio and reference period.
 * The cover page intentionally omits this header.
 *
 * @param data - The report model to render.
 *
 * @returns The running header.
 */
export function RunningHeader(props: {
  data: StatementReportData
}): ReactElement {
  const { data: DATA } = props

  return (
    <View
      fixed
      style={tw(
        "absolute left-8 right-8 top-6 flex-row justify-between items-center"
      )}
    >
      <View style={tw("flex-col justify-center items-start")}>
        <Text style={tw("text-xs text-subdued font-bold")}>
          {`${DATA.portfolio.name}`}
        </Text>
        <Text style={tw("text-xs text-subdued")}>
          {`${FormatMonthYear(DATA.periodEnd)}`}
        </Text>
      </View>
      <View style={tw("flex-row justify-center items-center")}>
        <Text style={tw("text-xs text-subdued")}>
          {DATA.portfolio.id}
        </Text>
      </View>
    </View>
  )
}
