/**
 * @summary
 * Provides the Use Portfolio Performance Progress hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useSharedPerformanceProgress } from "@/presentation/parts/hooks/use-shared-performance-progress.hook"

import { PORTFOLIO_PERFORMANCE_CALCULATE } from "../settings/labels.settings"
import type { PortfolioPerformanceCalculationProgress } from "../types/portfolio-performance-list.types"

/**
 * @summary
 * Resolves the figures a calculation progress dialog reports.
 *
 * @param job - The polled job snapshot, or null.
 *
 * @returns The processed and total units, the finished summary,
 *   and the skipped caveat when there is one.
 */
function usePortfolioPerformanceProgress(
  job: PortfolioPerformanceCalculationProgress | null
) {
  return useSharedPerformanceProgress({
    calculated: job?.calculated ?? 0,
    skipped: job?.skipped ?? 0,
    targetCount: job?.portfolioCount ?? 0,
    daysTotal: job?.daysTotal ?? 0,
    calculatedLabel:
      PORTFOLIO_PERFORMANCE_CALCULATE.CALCULATED_LABEL,
    targetLabel:
      PORTFOLIO_PERFORMANCE_CALCULATE.PORTFOLIOS_LABEL,
    skippedLabel: PORTFOLIO_PERFORMANCE_CALCULATE.SKIPPED_LABEL,
  })
}

export { usePortfolioPerformanceProgress }
