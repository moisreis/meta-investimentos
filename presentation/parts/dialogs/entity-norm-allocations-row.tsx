/**
 * @summary
 * Renders one attached norm of the Entity Norm Allocations UI.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IconTrash } from "@tabler/icons-react"

import { EntityPercentageInput } from "@/presentation/parts/components/entity-percentage-input"
import { Button } from "@/presentation/ui/button"
import type {
  NormAllocationField,
  NormPortfolioAllocation,
} from "@/presentation/types/norms-portfolio.types"

import type { EntityNormAllocationsCopy } from "./entity-norm-allocations.types"

interface EntityNormAllocationsRowProps {
  // The attached norm and its bounds.
  row: NormPortfolioAllocation

  // Labels of the three bounds and the remove affordance.
  copy: EntityNormAllocationsCopy

  // Message reported by the form schema when the bounds are
  // out of order.
  error?: string

  // Blocks every interaction while the form is submitting.
  disabled: boolean

  // Detaches this norm from the entity.
  onDetach: (normId: string) => void

  // Reports one edited bound of this norm.
  onBound: (
    normId: string,
    field: NormAllocationField,
    value: string
  ) => void
}

/**
 * @summary
 * Renders one norm row with its three editable bounds.
 *
 * @param props - Props of one attached norm row.
 *
 * @returns The row rendered inside the dialog.
 */
function EntityNormAllocationsRow({
  row,
  copy,
  error,
  disabled,
  onDetach,
  onBound,
}: EntityNormAllocationsRowProps) {
  return (
    <div
      key={row.normId}
      data-slot="norm-allocations-row"
      className="flex flex-col gap-3 rounded-lg border p-3"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 flex-col">
          <p className="truncate font-medium">{row.normName}</p>
          <p className="text-xs text-muted-foreground">
            {copy.ARTICLE_PREFIX} {row.articleNumber}
          </p>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label={copy.REMOVE_LABEL}
          disabled={disabled}
          onClick={() => onDetach(row.normId)}
        >
          <IconTrash />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label
          className="flex flex-col gap-1 text-xs text-muted-foreground"
          htmlFor={`norm-${row.normId}-min`}
        >
          {copy.MIN_LABEL}
          <EntityPercentageInput
            id={`norm-${row.normId}-min`}
            value={row.minAllocation}
            onChange={(value: string) =>
              onBound(row.normId, "minAllocation", value)
            }
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
          />
        </label>
        <label
          className="flex flex-col gap-1 text-xs text-muted-foreground"
          htmlFor={`norm-${row.normId}-target`}
        >
          {copy.TARGET_LABEL}
          <EntityPercentageInput
            id={`norm-${row.normId}-target`}
            value={row.targetAllocation}
            onChange={(value: string) =>
              onBound(row.normId, "targetAllocation", value)
            }
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
          />
        </label>
        <label
          className="flex flex-col gap-1 text-xs text-muted-foreground"
          htmlFor={`norm-${row.normId}-max`}
        >
          {copy.MAX_LABEL}
          <EntityPercentageInput
            id={`norm-${row.normId}-max`}
            value={row.maxAllocation}
            onChange={(value: string) =>
              onBound(row.normId, "maxAllocation", value)
            }
            disabled={disabled}
            aria-invalid={error ? "true" : undefined}
          />
        </label>
      </div>
    </div>
  )
}

export { EntityNormAllocationsRow }
