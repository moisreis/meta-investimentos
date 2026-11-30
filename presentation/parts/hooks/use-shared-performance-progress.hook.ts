/**
 * @summary
 * Provides the Use Shared Performance Progress hook.
 *
 * @remarks
 * A calculation owes one figure per target and per day, so the
 * bar reports the product of those counts. Skipped units still
 * advanced the run and only appear as a caveat when there are
 * any. The route supplies the labels for its own target kind.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { FormatCount } from "@/presentation/presenters/count.presenter"

interface UseSharedPerformanceProgressOptions {
  calculated: number
  skipped: number
  targetCount: number
  daysTotal: number
  calculatedLabel: string
  targetLabel: string
  skippedLabel: string
}

function useSharedPerformanceProgress({
  calculated,
  skipped,
  targetCount,
  daysTotal,
  calculatedLabel,
  targetLabel,
  skippedLabel,
}: UseSharedPerformanceProgressOptions) {
  const done = calculated + skipped
  const total = targetCount * daysTotal

  const summary = [
    {
      value: FormatCount(calculated),
      label: calculatedLabel,
    },
    {
      value: FormatCount(targetCount),
      label: targetLabel,
    },
  ]

  const warning =
    skipped > 0
      ? `${FormatCount(skipped)} ${skippedLabel}`
      : null

  return { done, total, summary, warning }
}

export { useSharedPerformanceProgress }
