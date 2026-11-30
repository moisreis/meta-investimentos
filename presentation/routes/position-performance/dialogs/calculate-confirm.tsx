/**
 * @summary
 * Renders the Calculate Confirm UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { DateRange } from "react-day-picker"

import { SharedPerformanceCalculateConfirm } from "@/presentation/parts/dialogs/shared-performance-calculate-confirm"
import type { PositionPerformanceCalculationOption } from "../types/position-performance-list.types"

import { usePositionPerformanceWindow } from "../hooks/use-position-performance-window.hook"
import {
  POSITION_PERFORMANCE_CALCULATE,
  POSITION_PERFORMANCE_DATATABLE,
} from "../settings/labels.settings"

interface PositionPerformanceCalculateConfirmDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  positionOptions: PositionPerformanceCalculationOption[]
  positionId: string
  onPositionChange: (value: string) => void
  dateRange: DateRange | undefined
  onDateRangeChange: (range: DateRange | undefined) => void
  pending: boolean
  error: string | null
  onConfirm: () => void
}

/**
 * @summary
 * Renders the position performance confirm dialog.
 *
 * @remarks
 * Resolves the picker items through the route hook and supplies
 * the position copy to the shared confirm dialog.
 *
 * @returns The confirm dialog.
 */
function PositionPerformanceCalculateConfirmDialog({
  open,
  onOpenChange,
  positionOptions,
  positionId,
  onPositionChange,
  dateRange,
  onDateRangeChange,
  pending,
  error,
  onConfirm,
}: PositionPerformanceCalculateConfirmDialogProps) {
  const { items, handlePositionChange } =
    usePositionPerformanceWindow({
      positionOptions,
      positionId,
      onPositionChange,
    })

  return (
    <SharedPerformanceCalculateConfirm
      open={open}
      onOpenChange={onOpenChange}
      targetFieldId="performance-calculate-position"
      targetName="position"
      targetId={positionId}
      onTargetChange={handlePositionChange}
      targetLabel={POSITION_PERFORMANCE_CALCULATE.FIELD_POSITION}
      targetDescription={
        POSITION_PERFORMANCE_CALCULATE.FIELD_POSITION_DESCRIPTION
      }
      targetPlaceholder={
        POSITION_PERFORMANCE_DATATABLE.FILTER_POSITION_PLACEHOLDER
      }
      targetEmptyLabel={
        POSITION_PERFORMANCE_CALCULATE.ALL_POSITIONS_LABEL
      }
      items={items}
      dateRange={dateRange}
      onDateRangeChange={onDateRangeChange}
      datePlaceholder={
        POSITION_PERFORMANCE_DATATABLE.FILTER_DATE_PLACEHOLDER
      }
      title={POSITION_PERFORMANCE_CALCULATE.CONFIRM_TITLE}
      description={
        POSITION_PERFORMANCE_CALCULATE.CONFIRM_DESCRIPTION
      }
      dateRangeLabel={
        POSITION_PERFORMANCE_CALCULATE.FIELD_DATE_RANGE
      }
      error={error}
      pending={pending}
      onConfirm={onConfirm}
      cancelLabel={POSITION_PERFORMANCE_CALCULATE.CANCEL_BUTTON}
      confirmLabel={
        POSITION_PERFORMANCE_CALCULATE.CONFIRM_BUTTON
      }
      pendingLabel={
        POSITION_PERFORMANCE_CALCULATE.CONFIRM_PENDING_BUTTON
      }
    />
  )
}

export { PositionPerformanceCalculateConfirmDialog }
