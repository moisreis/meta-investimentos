/**
 * @summary
 * Renders the shared performance calculate progress dialog.
 *
 * @remarks
 * The running, failed and finished branches are identical across
 * the two performance routes. The route supplies the job state,
 * the derived figures and its own copy, so the shared part never
 * imports a route type.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntityJobProgressBar } from "@/presentation/parts/dialogs/entity-job-progress-bar"
import { EntityJobProgressSummary } from "@/presentation/parts/dialogs/entity-job-progress-summary"
import { EntityStatusMarker } from "@/presentation/parts/dialogs/entity-status-marker"
import { Button } from "@/presentation/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/presentation/ui/dialog"

interface SharedPerformanceCalculateProgressProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  running: boolean
  failed: boolean
  hasJob: boolean
  jobError: string | null
  done: number
  total: number
  summary: readonly { value: string; label: string }[]
  warning: string | null
  onDone: () => void
  progressTitle: string
  progressDescription: string
  errorTitle: string
  errorDescription: string
  successTitle: string
  successDescription: string
  progressLabel: string
  runningLabel: string
  closeLabel: string
  doneLabel: string
}

function SharedPerformanceCalculateProgress({
  open,
  onOpenChange,
  running,
  failed,
  hasJob,
  jobError,
  done,
  total,
  summary,
  warning,
  onDone,
  progressTitle,
  progressDescription,
  errorTitle,
  errorDescription,
  successTitle,
  successDescription,
  progressLabel,
  runningLabel,
  closeLabel,
  doneLabel,
}: SharedPerformanceCalculateProgressProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (nextOpen || !running) onOpenChange(nextOpen)
      }}
    >
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>
            {running
              ? progressTitle
              : failed
                ? errorTitle
                : successTitle}
          </DialogTitle>

          <DialogDescription>
            {running
              ? progressDescription
              : failed
                ? errorDescription
                : successDescription}
          </DialogDescription>
        </DialogHeader>

        {running ? (
          <>
            {hasJob ? (
              <EntityJobProgressBar
                label={progressLabel}
                done={done}
                total={total}
              />
            ) : null}

            <EntityStatusMarker tone="running" role="status">
              {runningLabel}
            </EntityStatusMarker>
          </>
        ) : failed ? (
          <>
            <EntityStatusMarker tone="error">
              {jobError ?? errorDescription}
            </EntityStatusMarker>

            <DialogFooter>
              <Button variant="outline" onClick={onDone}>
                {closeLabel}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <EntityStatusMarker tone="success">
              {successDescription}
            </EntityStatusMarker>

            <EntityJobProgressSummary counts={summary} />

            {warning ? (
              <EntityStatusMarker tone="warning">
                {warning}
              </EntityStatusMarker>
            ) : null}

            <DialogFooter>
              <Button onClick={onDone}>{doneLabel}</Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  )
}

export { SharedPerformanceCalculateProgress }
