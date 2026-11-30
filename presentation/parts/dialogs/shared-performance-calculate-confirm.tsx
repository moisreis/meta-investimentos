/**
 * @summary
 * Renders the shared performance calculate confirm dialog.
 *
 * @remarks
 * Both performance routes ask for a target and a date window
 * before starting a calculation. The shared part owns that
 * markup; the route passes the picker items, copy and handler it
 * already resolves.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { DateRange } from "react-day-picker"

import { SharedEntityCombobox } from "@/presentation/parts/forms/shared-entity-combobox"
import { EntityDateRangeFilter } from "@/presentation/parts/filters/entity-date-range"
import { Button } from "@/presentation/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/presentation/ui/dialog"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "@/presentation/ui/field"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"

interface SharedPerformanceCalculateConfirmProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  targetFieldId: string
  targetName: string
  targetId: string
  onTargetChange: (value: string) => void
  targetLabel: string
  targetDescription: string
  targetPlaceholder: string
  targetEmptyLabel: string
  items: readonly EntityComboboxItem[]
  dateRange: DateRange | undefined
  onDateRangeChange: (range: DateRange | undefined) => void
  datePlaceholder: string
  title: string
  description: string
  dateRangeLabel: string
  error: string | null
  pending: boolean
  onConfirm: () => void
  cancelLabel: string
  confirmLabel: string
  pendingLabel: string
}

function SharedPerformanceCalculateConfirm({
  open,
  onOpenChange,
  targetFieldId,
  targetName,
  targetId,
  onTargetChange,
  targetLabel,
  targetDescription,
  targetPlaceholder,
  targetEmptyLabel,
  items,
  dateRange,
  onDateRangeChange,
  datePlaceholder,
  title,
  description,
  dateRangeLabel,
  error,
  pending,
  onConfirm,
  cancelLabel,
  confirmLabel,
  pendingLabel,
}: SharedPerformanceCalculateConfirmProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        <Field>
          <FieldLabel htmlFor={targetFieldId}>
            {targetLabel}
          </FieldLabel>

          <FieldContent>
            <SharedEntityCombobox
              id={targetFieldId}
              name={targetName}
              value={targetId}
              onValueChange={onTargetChange}
              placeholder={targetPlaceholder}
              emptyLabel={targetEmptyLabel}
              items={items}
              disabled={pending}
            />

            <FieldDescription>
              {targetDescription}
            </FieldDescription>
          </FieldContent>
        </Field>

        <Field>
          <FieldLabel>{dateRangeLabel}</FieldLabel>

          <FieldContent>
            <EntityDateRangeFilter
              value={dateRange}
              onChange={onDateRangeChange}
              placeholder={datePlaceholder}
              variant="field"
            />

            {error ? <FieldError>{error}</FieldError> : null}
          </FieldContent>
        </Field>

        <DialogFooter>
          <Button
            variant="outline"
            disabled={pending}
            onClick={() => onOpenChange(false)}
          >
            {cancelLabel}
          </Button>
          <Button disabled={pending} onClick={onConfirm}>
            {pending ? pendingLabel : confirmLabel}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { SharedPerformanceCalculateConfirm }
