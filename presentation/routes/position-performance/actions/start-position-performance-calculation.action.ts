/**
 * @summary
 * Handles the Start Position Performance Calculation server
 * action.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use server"

import {
  buildPositionPerformanceCalculationPlan,
  type PositionPerformanceCalculationUnit,
} from "@/jobs/position-performance-calculate.job"
import { PositionPerformanceContainer } from "@/presentation/composition/position-performance.container"
import { StartPerformanceCalculation } from "@/presentation/parts/actions/shared-performance-calculation.helper"
import type { ActionResult } from "@/presentation/presenters/action-result.presenter"

import {
  completePositionPerformanceCalculationJob,
  createPositionPerformanceCalculationJob,
  updatePositionPerformanceCalculationJob,
} from "../jobs/position-performance-calculate-job.store"
import { POSITION_PERFORMANCE_CALCULATE } from "../settings/labels.settings"
import { START_POSITION_PERFORMANCE_CALCULATION_SCHEMA } from "../validations/position-performance-actions.validation"

/**
 * @summary
 * Starts a position performance calculation for the given
 * positions and date range.
 *
 * @remarks
 * Resolves the session user, validates the target date range
 * with **Zod**, lists the portfolios and positions visible to
 * that actor and builds the position × date plan. When
 * `positionId` is null, every visible position is calculated; a
 * manager sees every user's positions. The actual calculation
 * runs asynchronously in the background, updating the job store
 * while the client polls the progress. The acting user is
 * derived from the session, never from the payload.
 *
 * @param input - The untrusted positions and date range
 *                payload.
 *
 * @returns The job id, or a failure result.
 *
 * @example
 * const RESULT =
 *   await startPositionPerformanceCalculationAction({
 *   positionId: null,
 *   from: "2026-09-01",
 *   to: "2026-09-30",
 * });
 */
export async function startPositionPerformanceCalculationAction(
  input: unknown
): Promise<ActionResult<string>> {
  return StartPerformanceCalculation({
    input,
    schema: START_POSITION_PERFORMANCE_CALCULATION_SCHEMA,
    listTargets: async (actor) => {
      const {
        list: LIST_PORTFOLIOS,
        listPositions: LIST_POSITIONS,
      } = PositionPerformanceContainer()

      const PORTFOLIOS = await LIST_PORTFOLIOS.execute({
        userId: actor.id,
        role: actor.role,
      })

      return LIST_POSITIONS.execute({
        portfolioIds: PORTFOLIOS.map(
          (portfolio) => portfolio.id
        ),
      })
    },
    getTargetId: (values) => values.positionId,
    notFoundMessage: "Posição não encontrada.",
    buildPlan: (targetIds, from, to) =>
      buildPositionPerformanceCalculationPlan({
        positionIds: targetIds,
        from,
        to,
      }),
    createJob: ({ count, daysTotal }) =>
      createPositionPerformanceCalculationJob({
        positionCount: count,
        daysTotal,
      }),
    getCalculate: () => {
      const { calculate: CALCULATE } =
        PositionPerformanceContainer()

      return (unit: PositionPerformanceCalculationUnit) =>
        CALCULATE.execute({
          positionId: unit.positionId,
          date: unit.date.toISOString(),
        })
    },
    updateJob: updatePositionPerformanceCalculationJob,
    completeJob: completePositionPerformanceCalculationJob,
    logScope: "position-performance",
    failureDescription:
      POSITION_PERFORMANCE_CALCULATE.ERROR_DESCRIPTION,
    auditEntity: "PositionPerformance",
  })
}
