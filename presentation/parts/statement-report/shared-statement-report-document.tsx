/**
 * @summary
 * Renders the Shared Statement Report Document UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { Document } from "@react-pdf/renderer"
import type { DocumentProps } from "@react-pdf/renderer"
import type { ReactElement } from "react"

import type { StatementReportData } from "@/services/statement/report/statement-report.types"

import { BuildAnalysisStatementReportPages } from "./shared-statement-report-pages-analysis"
import { BuildMainStatementReportPages } from "./shared-statement-report-pages-main"
import { BuildStatementReportCoverPage } from "./shared-statement-report-page"

/**
 * @summary
 * Builds the PDF document of the institutional report.
 *
 * @remarks
 * Opens with a cover carrying the brand mark, the institution
 * and the portfolio identification, then flows the report body
 * through a single wrapping page: the executive dashboard, the
 * month-by-month performance and earnings, the investment
 * portfolio, the monthly patrimony and movements, the checking
 * accounts, the fund reference, the distributions, the per-index
 * and per-asset-type figures, the policy compliance, the
 * accumulated indexes and the monthly index table. Every page
 * closes with a running footer carrying the portfolio, the
 * period and the page number over the total. Conforms to
 * **PDF/A-2b** so the file is safe to archive.
 *
 * @param data - The report model to render.
 *
 * @returns The `<Document>` element.
 *
 * @example
 * renderToBuffer(BuildStatementReportDocument(DATA));
 */
export function BuildStatementReportDocument(
  data: StatementReportData
): ReactElement<DocumentProps> {
  return (
    <Document
      title={`${data.portfolio.name} - ${data.periodLabel}`}
      author="Meta Investimentos"
      language="pt-BR"
      conformance="PDF/A-2b"
    >
      {BuildStatementReportCoverPage(data)}
      {BuildMainStatementReportPages(data)}
      {BuildAnalysisStatementReportPages(data)}
    </Document>
  )
}
