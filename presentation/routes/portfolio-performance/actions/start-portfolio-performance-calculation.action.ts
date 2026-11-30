/**
 * @summary
 * Handles the Start Portfolio Performance Calculation server
 * action.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use server"

import {
  buildPerformanceCalculationPlan,
  type PortfolioPerformanceCalculationUnit,
} from "@/jobs/portfolio-performance-calculate.job"
import { PortfolioPerformanceContainer } from "@/presentation/composition/portfolio-performance.container"
import { StartPerformanceCalculation } from "@/presentation/parts/actions/shared-performance-calculation.helper"
import type { ActionResult } from "@/presentation/presenters/action-result.presenter"

import {
  completePortfolioPerformanceCalculationJob,
  createPortfolioPerformanceCalculationJob,
  updatePortfolioPerformanceCalculationJob,
} from "../jobs/portfolio-performance-calculate-job.store"
import { PORTFOLIO_PERFORMANCE_CALCULATE } from "../settings/labels.settings"
import { START_PORTFOLIO_PERFORMANCE_CALCULATION_SCHEMA } from "../validations/portfolio-performance-actions.validation"

/**
 * @summary
 * Starts a performance calculation for the given portfolios and
 * date range.
 *
 * @remarks
 * Resolves the session user, validates the target date range
 * with **Zod**, lists the portfolios visible to that actor and
 * builds the portfolio × date plan. When `portfolioId` is null,
 * every visible portfolio is calculated; a manager sees every
 * user's portfolios. The actual calculation runs asynchronously
 * in the background, updating the job store while the client
 * polls the progress. The acting user is derived from the
 * session, never from the payload.
 *
 * @param input - The untrusted portfolios and date range
 *                payload.
 *
 * @returns The job id, or a failure result.
 *
 * @example
 * const RESULT =
 *   await startPortfolioPerformanceCalculationAction({
 *   portfolioId: null,
 *   from: "2026-09-01",
 *   to: "2026-09-30",
 * });
 */
export async function startPortfolioPerformanceCalculationAction(
  input: unknown
): Promise<ActionResult<string>> {
  return StartPerformanceCalculation({
    input,
    schema: START_PORTFOLIO_PERFORMANCE_CALCULATION_SCHEMA,
    listTargets: async (actor) => {
      const { list: LIST_PORTFOLIOS } =
        PortfolioPerformanceContainer()

      return LIST_PORTFOLIOS.execute({
        userId: actor.id,
        role: actor.role,
      })
    },
    getTargetId: (values) => values.portfolioId,
    notFoundMessage: "Carteira não encontrada.",
    buildPlan: (targetIds, from, to) =>
      buildPerformanceCalculationPlan({
        portfolioIds: targetIds,
        from,
        to,
      }),
    createJob: ({ count, daysTotal }) =>
      createPortfolioPerformanceCalculationJob({
        portfolioCount: count,
        daysTotal,
      }),
    getCalculate: () => {
      const { calculate: CALCULATE } =
        PortfolioPerformanceContainer()

      return (unit: PortfolioPerformanceCalculationUnit) =>
        CALCULATE.execute({
          portfolioId: unit.portfolioId,
          date: unit.date.toISOString(),
        })
    },
    updateJob: updatePortfolioPerformanceCalculationJob,
    completeJob: completePortfolioPerformanceCalculationJob,
    logScope: "portfolio-performance",
    failureDescription:
      PORTFOLIO_PERFORMANCE_CALCULATE.ERROR_DESCRIPTION,
    auditEntity: "PortfolioPerformance",
  })
}
