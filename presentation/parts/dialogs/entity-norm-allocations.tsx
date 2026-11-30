/**
 * @summary
 * Renders the Entity Norm Allocations UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import * as React from "react"

import type { NormAllocationField } from "@/presentation/types/norms-portfolio.types"

import {
  AttachNormAllocation,
  BuildNormComboboxItems,
  DetachNormAllocation,
  FilterAvailableNorms,
  UpdateNormAllocationBound,
} from "./entity-norm-allocations.helper"
import { EntityNormAllocationsDialog } from "./entity-norm-allocations-dialog"
import { EntityNormAllocationsSummary } from "./entity-norm-allocations-summary"
import type { EntityNormAllocationsProps } from "./entity-norm-allocations.types"

/**
 * @summary
 * Renders the trigger that attaches norms to an entity and the
 * dialog that bounds each one.
 *
 * @remarks
 * An entity such as a portfolio is not only a set of fields: it
 * also has to answer "which rules apply to it, and within which
 * range". That is a collection of rows, each with three bounds,
 * so it is its own dialog rather than three more inputs on the
 * form. The trigger states how many norms are attached, and the
 * summary under it lists the bounds the user typed, so the form
 * stays readable without reopening the dialog.
 *
 * The picker only offers the norms that are not attached yet,
 * and a freshly picked norm starts at `0` for all three bounds,
 * which already satisfies min <= target <= max so the user can
 * fill one bound at a time.
 *
 * The dialog owns its open state and the pending pick, which is
 * why the owning form needs no hook of its own: it holds the
 * rows and nothing else.
 *
 * @param props - Props of the norm allocations dialog.
 *
 * @returns The trigger, the dialog and the summary.
 *
 * @example
 * <EntityNormAllocations
 *   allocations={norms}
 *   onAllocationsChange={updateNorms}
 *   options={options}
 *   copy={NORM_ALLOCATIONS}
 * />
 */
function EntityNormAllocations({
  allocations,
  onAllocationsChange,
  options,
  copy,
  error,
  disabled = false,
}: EntityNormAllocationsProps) {
  const [OPEN, setOpen] = React.useState(false)
  const [PICKED, setPicked] = React.useState("")

  const AVAILABLE = FilterAvailableNorms(allocations, options)

  const ITEMS = BuildNormComboboxItems(AVAILABLE)

  /**
   * @summary
   * Attaches the norm the picker is holding.
   */
  function AttachPicked() {
    const OPTION = AVAILABLE.find(
      (option) => option.id === PICKED
    )

    if (!OPTION) return

    onAllocationsChange(
      AttachNormAllocation(allocations, OPTION)
    )

    setPicked("")
  }

  /**
   * @summary
   * Detaches one norm from the entity.
   *
   * @param normId - Id of the norm to detach.
   */
  function Detach(normId: string) {
    onAllocationsChange(
      DetachNormAllocation(allocations, normId)
    )
  }

  /**
   * @summary
   * Reports one edited bound of one attached norm.
   *
   * @param normId - Id of the edited norm.
   * @param field - The bound being edited.
   * @param value - The masked value of the bound.
   */
  function Bound(
    normId: string,
    field: NormAllocationField,
    value: string
  ) {
    onAllocationsChange(
      UpdateNormAllocationBound(
        allocations,
        normId,
        field,
        value
      )
    )
  }

  return (
    <div className="flex flex-col gap-2">
      <EntityNormAllocationsDialog
        open={OPEN}
        onOpenChange={setOpen}
        picked={PICKED}
        onPickedChange={setPicked}
        items={ITEMS}
        allocations={allocations}
        availableCount={AVAILABLE.length}
        copy={copy}
        error={error}
        disabled={disabled}
        onAttach={AttachPicked}
        onClose={() => setOpen(false)}
        onDetach={Detach}
        onBound={Bound}
      />

      <EntityNormAllocationsSummary
        allocations={allocations}
        copy={copy}
      />

      {error ? (
        <p className="text-xs text-destructive">{error}</p>
      ) : null}
    </div>
  )
}

export { EntityNormAllocations }
