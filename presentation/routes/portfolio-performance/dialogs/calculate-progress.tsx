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

import { usePortfolioPerformanceProgress } from "../hooks/use-portfolio-performance-progress.hook"
import { PORTFOLIO_PERFORMANCE_CALCULATE } from "../settings/labels.settings"
import type { PortfolioPerformanceCalculationProgress } from "../types/portfolio-performance-list.types"

interface PortfolioPerformanceCalculateProgressDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  job: PortfolioPerformanceCalculationProgress | null
  onDone: () => void
}

/**
 * @summary
 * Renders the portfolio performance calculation progress dialog.
 *
 * @remarks
 * Derives the progress figures through the route hook and hands
 * the job state and copy to the shared dialog.
 *
 * @returns The calculation progress dialog.
 */
function PortfolioPerformanceCalculateProgressDialog({
  open,
  onOpenChange,
  job,
  onDone,
}: PortfolioPerformanceCalculateProgressDialogProps) {
  const RUNNING = job === null || job.status === "running"
  const FAILED = job?.status === "error"

  const { done, total, summary, warning } =
    usePortfolioPerformanceProgress(job)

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
        PORTFOLIO_PERFORMANCE_CALCULATE.PROGRESS_TITLE
      }
      progressDescription={
        PORTFOLIO_PERFORMANCE_CALCULATE.PROGRESS_DESCRIPTION
      }
      errorTitle={PORTFOLIO_PERFORMANCE_CALCULATE.ERROR_TITLE}
      errorDescription={
        PORTFOLIO_PERFORMANCE_CALCULATE.ERROR_DESCRIPTION
      }
      successTitle={
        PORTFOLIO_PERFORMANCE_CALCULATE.SUCCESS_TITLE
      }
      successDescription={
        PORTFOLIO_PERFORMANCE_CALCULATE.SUCCESS_DESCRIPTION
      }
      progressLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.PROGRESS_LABEL
      }
      runningLabel={
        PORTFOLIO_PERFORMANCE_CALCULATE.PROGRESS_RUNNING_LABEL
      }
      closeLabel={PORTFOLIO_PERFORMANCE_CALCULATE.CLOSE_BUTTON}
      doneLabel={PORTFOLIO_PERFORMANCE_CALCULATE.DONE_BUTTON}
    />
  )
}

export { PortfolioPerformanceCalculateProgressDialog }
