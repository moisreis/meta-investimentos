/**
 * @summary
 * Builds the analysis pages of the statement report document.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PageProps } from "@react-pdf/renderer"
import type { ReactElement } from "react"

import type { StatementReportData } from "@/services/statement/report/statement-report.types"

import { AccumulatedIndexesSection } from "./shared-statement-report-section-accumulated-indexes"
import { ComplianceSection } from "./shared-statement-report-section-compliance"
import { DistributionDonutsSection } from "./shared-statement-report-section-distribution-donuts"
import { DistributionFundsSection } from "./shared-statement-report-section-distribution-funds"
import {
  CategoryBarsSection,
  IndexBarsSection,
} from "./shared-statement-report-section-figures-bars"
import { IndexMonthsSection } from "./shared-statement-report-section-index-months"
import { BuildStatementReportPage } from "./shared-statement-report-page"

/**
 * @summary
 * Builds the distribution, figure and index pages.
 *
 * @param data - The report model to render.
 *
 * @returns The analysis pages, in reading order.
 */
export function BuildAnalysisStatementReportPages(
  data: StatementReportData
): ReactElement<PageProps>[] {
  return [
    // 9 - Distributions by fund
    BuildStatementReportPage({
      pageKey: "distributions-by-fund",
      data,
      title: "Distribuição da carteira por fundos.",
      children: (
        <DistributionFundsSection rows={data.fundDistribution} />
      ),
    }),
    // 10 - Distributions by institution and index
    BuildStatementReportPage({
      pageKey: "distributions-by-institution-and-index",
      data,
      title:
        "Distribuição da carteira por instituições e índices econômicos.",
      children: (
        <DistributionDonutsSection
          indexes={data.indexDistribution}
          institutions={data.institutionDistribution}
        />
      ),
    }),
    // 11 - Patrimony and earnings by index
    BuildStatementReportPage({
      pageKey: "patrimony-and-earnings-by-index",
      data,
      title: "Rendimento e patrimônio por índice de referência.",
      children: <IndexBarsSection rows={data.indexFigures} />,
    }),
    // 12 - Patrimony and earnings by category
    BuildStatementReportPage({
      pageKey: "patrimony-and-earnings-by-category",
      data,
      title: "Rendimento e patrimônio por categoria.",
      children: <CategoryBarsSection rows={data.assetTypes} />,
    }),
    // 13 - Compliance verification
    BuildStatementReportPage({
      pageKey: "compliance-verification",
      data,
      title: "Verificação de conformidade da carteira.",
      children: <ComplianceSection rows={data.compliance} />,
    }),
    // 14 - Benchmark index per month
    BuildStatementReportPage({
      pageKey: "benchmark-index-per-month",
      data,
      title: "Índices de referência por mês.",
      children: <IndexMonthsSection rows={data.indexMonths} />,
    }),
    // 14 - Accumulated indexes
    BuildStatementReportPage({
      pageKey: "accumulated-indexes",
      data,
      title: "Índices acumulados.",
      children: (
        <AccumulatedIndexesSection
          rows={data.accumulatedIndexes}
        />
      ),
      closingNote: true,
    }),
  ]
}
