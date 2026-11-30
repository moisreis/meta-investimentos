/**
 * @summary
 * Provides the Use Position Performance Progress hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useSharedPerformanceProgress } from "@/presentation/parts/hooks/use-shared-performance-progress.hook"

import { POSITION_PERFORMANCE_CALCULATE } from "../settings/labels.settings"
import type { PositionPerformanceCalculationProgress } from "../types/position-performance-list.types"

/**
 * @summary
 * Resolves the figures a calculation progress dialog reports.
 *
 * @param job - The polled job snapshot, or null.
 *
 * @returns The processed and total units, the finished summary,
 *   and the skipped caveat when there is one.
 */
function usePositionPerformanceProgress(
  job: PositionPerformanceCalculationProgress | null
) {
  return useSharedPerformanceProgress({
    calculated: job?.calculated ?? 0,
    skipped: job?.skipped ?? 0,
    targetCount: job?.positionCount ?? 0,
    daysTotal: job?.daysTotal ?? 0,
    calculatedLabel:
      POSITION_PERFORMANCE_CALCULATE.CALCULATED_LABEL,
    targetLabel: POSITION_PERFORMANCE_CALCULATE.POSITIONS_LABEL,
    skippedLabel: POSITION_PERFORMANCE_CALCULATE.SKIPPED_LABEL,
  })
}

export { usePositionPerformanceProgress }
