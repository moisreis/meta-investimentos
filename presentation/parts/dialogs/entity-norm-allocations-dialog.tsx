/**
 * @summary
 * Renders the Entity Norm Allocations dialog.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IconPlus } from "@tabler/icons-react"

import {
  EntityCombobox,
  type EntityComboboxItem,
} from "@/presentation/parts/components/entity-combobox"
import { Button } from "@/presentation/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/presentation/ui/dialog"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/presentation/ui/empty"
import type {
  NormAllocationField,
  NormPortfolioAllocation,
} from "@/presentation/types/norms-portfolio.types"

import { EntityNormAllocationsRow } from "./entity-norm-allocations-row"
import type { EntityNormAllocationsCopy } from "./entity-norm-allocations.types"

interface EntityNormAllocationsDialogProps {
  // Whether the dialog is open.
  open: boolean

  // Reports an open/close request from the dialog primitives.
  onOpenChange: (open: boolean) => void

  // Norm held by the picker.
  picked: string

  // Reports a change of the picker selection.
  onPickedChange: (value: string) => void

  // Items the picker may offer.
  items: EntityComboboxItem[]

  // Norms already attached to the entity.
  allocations: NormPortfolioAllocation[]

  // How many norms the picker may still offer.
  availableCount: number

  // Copy of every string the dialog renders.
  copy: EntityNormAllocationsCopy

  // Message reported by the form schema when the bounds of
  // one norm are out of order.
  error?: string

  // Blocks every interaction while the form is submitting.
  disabled: boolean

  // Attaches the norm the picker is holding.
  onAttach: () => void

  // Closes the dialog from either footer action.
  onClose: () => void

  // Detaches one norm from the entity.
  onDetach: (normId: string) => void

  // Reports one edited bound of one attached norm.
  onBound: (
    normId: string,
    field: NormAllocationField,
    value: string
  ) => void
}

/**
 * @summary
 * Renders the trigger, the picker and the attached norm rows.
 *
 * @param props - Props of the norm allocations dialog.
 *
 * @returns The dialog rendered under the trigger.
 */
function EntityNormAllocationsDialog({
  open,
  onOpenChange,
  picked,
  onPickedChange,
  items,
  allocations,
  availableCount,
  copy,
  error,
  disabled,
  onAttach,
  onClose,
  onDetach,
  onBound,
}: EntityNormAllocationsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled || availableCount === 0}
          />
        }
      >
        <IconPlus />
        {copy.TRIGGER_LABEL}
      </DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{copy.TITLE}</DialogTitle>
          <DialogDescription>
            {copy.DESCRIPTION}
          </DialogDescription>
        </DialogHeader>

        <div className="flex gap-2">
          <EntityCombobox
            id="norm-allocations-picker"
            name="normAllocationsPicker"
            value={picked}
            onValueChange={onPickedChange}
            placeholder={copy.SEARCH_PLACEHOLDER}
            items={items}
            emptyLabel={copy.SEARCH_EMPTY_LABEL}
            clearable
            disabled={disabled}
          />
          <Button
            size="sm"
            disabled={disabled || picked === ""}
            onClick={onAttach}
          >
            <IconPlus />
            {copy.ADD_LABEL}
          </Button>
        </div>

        {allocations.length === 0 ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>{copy.EMPTY_TITLE}</EmptyTitle>
              <EmptyDescription>
                {copy.EMPTY_DESCRIPTION}
              </EmptyDescription>
            </EmptyHeader>
          </Empty>
        ) : (
          <div className="flex max-h-72 flex-col gap-3 overflow-y-auto">
            <p className="text-xs text-muted-foreground">
              {copy.ATTACHED_TITLE(allocations.length)}
            </p>

            {allocations.map((row) => (
              <EntityNormAllocationsRow
                key={row.normId}
                row={row}
                copy={copy}
                error={error}
                disabled={disabled}
                onDetach={onDetach}
                onBound={onBound}
              />
            ))}
          </div>
        )}

        {availableCount === 0 && allocations.length > 0 ? (
          <p className="text-xs text-muted-foreground">
            {copy.EXHAUSTED_LABEL}
          </p>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={disabled}
            onClick={onClose}
          >
            {copy.CANCEL_LABEL}
          </Button>
          <Button
            type="button"
            disabled={disabled}
            onClick={onClose}
          >
            {copy.CONFIRM_LABEL}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

export { EntityNormAllocationsDialog }
