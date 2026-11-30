/**
 * @summary
 * Builds the page shells of the statement report document.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Page, Text, View } from "@react-pdf/renderer"
import type { PageProps } from "@react-pdf/renderer"
import type { ReactElement, ReactNode } from "react"

import type { StatementReportData } from "@/services/statement/report/statement-report.types"

import { StatementReportCoverSection } from "./shared-statement-report-cover"
import {
  ClosingNote,
  RunningFooter,
} from "./shared-statement-report-footer"
import { RunningHeader } from "./shared-statement-report-header"
import { STATEMENT_REPORT_PAGE_TITLE_STYLE } from "./shared-statement-report-page-title.constants"
import { tw } from "./shared-statement-report-styles.constants"
import { Watermark } from "./shared-statement-report-watermark"

export interface StatementReportPageProps {
  // Report carried by the page chrome.
  data: StatementReportData

  // Stable key of the page inside the document.
  pageKey: string

  // Heading of the page, when it has one.
  title?: string

  // Body rendered between the header and the footer.
  children: ReactNode

  // Whether the last page closes with the institutional note.
  closingNote?: boolean
}

/**
 * @summary
 * Builds the cover page of the report.
 *
 * @param data - The report model to render.
 *
 * @returns The cover page element.
 */
export function BuildStatementReportCoverPage(
  data: StatementReportData
): ReactElement<PageProps> {
  return (
    <Page
      key="statement-report-cover"
      size="A4"
      orientation="landscape"
      style={tw("bg-background p-8 pb-16 text-foreground")}
    >
      <StatementReportCoverSection data={data} />
    </Page>
  )
}

/**
 * @summary
 * Builds one wrapped page of the report body.
 *
 * @param props - Chrome, heading and body of the page.
 *
 * @returns The page element.
 */
export function BuildStatementReportPage({
  data,
  pageKey,
  title,
  children,
  closingNote = false,
}: StatementReportPageProps): ReactElement<PageProps> {
  return (
    <Page
      key={pageKey}
      size="A4"
      orientation="landscape"
      wrap
      style={tw("bg-background p-8 pb-16 pt-16 text-foreground")}
    >
      <Watermark />
      <RunningHeader data={data} />
      {title ? (
        <View style={tw("flex-col")}>
          <Text style={STATEMENT_REPORT_PAGE_TITLE_STYLE}>
            {title}
          </Text>
        </View>
      ) : null}
      {children}
      {closingNote ? <ClosingNote /> : null}
      <RunningFooter data={data} />
    </Page>
  )
}
