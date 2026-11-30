/**
 * @summary
 * Renders the Calculate Progress UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { SharedPerformanceCalculateProgress } from "@/presentation/parts/dialogs/shared-performance-calculate-progress"

import { usePositionPerformanceProgress } from "../hooks/use-position-performance-progress.hook"
import { POSITION_PERFORMANCE_CALCULATE } from "../settings/labels.settings"
import type { PositionPerformanceCalculationProgress } from "../types/position-performance-list.types"

interface PositionPerformanceCalculateProgressDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  job: PositionPerformanceCalculationProgress | null
  onDone: () => void
}

/**
 * @summary
 * Renders the position performance calculation progress dialog.
 *
 * @remarks
 * Derives the progress figures through the route hook and hands
 * the job state and copy to the shared dialog.
 *
 * @returns The calculation progress dialog.
 */
function PositionPerformanceCalculateProgressDialog({
  open,
  onOpenChange,
  job,
  onDone,
}: PositionPerformanceCalculateProgressDialogProps) {
  const RUNNING = job === null || job.status === "running"
  const FAILED = job?.status === "error"

  const { done, total, summary, warning } =
    usePositionPerformanceProgress(job)

  return (
    <SharedPerformanceCalculateProgress
      open={open}
      onOpenChange={onOpenChange}
      running={RUNNING}
      failed={Boolean(FAILED)}
      hasJob={job !== null}
      jobError={job?.error ?? null}
      done={done}
      total={total}
      summary={summary}
      warning={warning}
      onDone={onDone}
      progressTitle={
        POSITION_PERFORMANCE_CALCULATE.PROGRESS_TITLE
      }
      progressDescription={
        POSITION_PERFORMANCE_CALCULATE.PROGRESS_DESCRIPTION
      }
      errorTitle={POSITION_PERFORMANCE_CALCULATE.ERROR_TITLE}
      errorDescription={
        POSITION_PERFORMANCE_CALCULATE.ERROR_DESCRIPTION
      }
      successTitle={POSITION_PERFORMANCE_CALCULATE.SUCCESS_TITLE}
      successDescription={
        POSITION_PERFORMANCE_CALCULATE.SUCCESS_DESCRIPTION
      }
      progressLabel={
        POSITION_PERFORMANCE_CALCULATE.PROGRESS_LABEL
      }
      runningLabel={
        POSITION_PERFORMANCE_CALCULATE.PROGRESS_RUNNING_LABEL
      }
      closeLabel={POSITION_PERFORMANCE_CALCULATE.CLOSE_BUTTON}
      doneLabel={POSITION_PERFORMANCE_CALCULATE.DONE_BUTTON}
    />
  )
}

export { PositionPerformanceCalculateProgressDialog }
