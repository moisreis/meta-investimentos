/**
 * @summary
 * Builds the main pages of the statement report document.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { PageProps } from "@react-pdf/renderer"
import type { ReactElement } from "react"

import type { StatementReportData } from "@/services/statement/report/statement-report.types"

import { CheckingAccountsSection } from "./shared-statement-report-section-checking-accounts"
import { DashboardSection } from "./shared-statement-report-section-dashboard"
import { FundsSection } from "./shared-statement-report-section-funds"
import { MovementSection } from "./shared-statement-report-section-movement"
import { PatrimonySection } from "./shared-statement-report-section-patrimony"
import { PerformanceSection } from "./shared-statement-report-section-performance"
import { PositionsSection } from "./shared-statement-report-section-positions"
import { BuildStatementReportPage } from "./shared-statement-report-page"

/**
 * @summary
 * Builds the KPI, return, holding and cash flow pages.
 *
 * @param data - The report model to render.
 *
 * @returns The main body pages, in reading order.
 */
export function BuildMainStatementReportPages(
  data: StatementReportData
): ReactElement<PageProps>[] {
  return [
    // 2 - Main KPI's
    BuildStatementReportPage({
      pageKey: "main-kpis",
      data,
      children: <DashboardSection data={data} />,
    }),
    // 3 - Return and earnings
    BuildStatementReportPage({
      pageKey: "return-and-earnings",
      data,
      title:
        "Acompanhe a rentabilidade e a evolução mensal da sua carteira.",
      children: <PerformanceSection data={data} />,
    }),
    // 4 - Positions
    BuildStatementReportPage({
      pageKey: "positions",
      data,
      title: "Lista de fundos de investimentos.",
      children: <PositionsSection rows={data.positions} />,
    }),
    // 5 - Checking accounts
    BuildStatementReportPage({
      pageKey: "checking-accounts",
      data,
      title: "Visualize suas contas correntes.",
      children: (
        <CheckingAccountsSection rows={data.checkingAccounts} />
      ),
    }),
    // 6 - Funds and norms
    BuildStatementReportPage({
      pageKey: "funds-and-norms",
      data,
      title: "Consulte o enquadramento dos seus fundos.",
      children: <FundsSection rows={data.fundAssets} />,
    }),
    // 7 - Patrimony
    BuildStatementReportPage({
      pageKey: "patrimony",
      data,
      title: "Evolução do patrimônio.",
      children: <PatrimonySection rows={data.patrimonyMonths} />,
    }),
    // 8 - Cash flow history
    BuildStatementReportPage({
      pageKey: "cash-flow-history",
      data,
      title: "Histórico mensal de fluxo de caixa.",
      children: <MovementSection rows={data.movementMonths} />,
    }),
  ]
}
