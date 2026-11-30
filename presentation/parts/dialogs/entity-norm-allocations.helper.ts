/**
 * @summary
 * Provides the Entity Norm Allocations row helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { MaskPercentage } from "@/presentation/masks/percentage.mask"
import type { EntityComboboxItem } from "@/presentation/parts/components/entity-combobox"
import type {
  NormAllocationField,
  NormOption,
  NormPortfolioAllocation,
} from "@/presentation/types/norms-portfolio.types"

/**
 * @summary
 * Keeps only the norms the picker may still offer.
 *
 * @param allocations - Norms already attached to the entity.
 * @param options - Every norm the registry offers.
 *
 * @returns The options that are not attached yet.
 */
export function FilterAvailableNorms(
  allocations: NormPortfolioAllocation[],
  options: NormOption[]
): NormOption[] {
  return options.filter(
    (option) =>
      !allocations.some((row) => row.normId === option.id)
  )
}

/**
 * @summary
 * Turns the available norms into picker items.
 *
 * @param options - Norms the picker may still offer.
 *
 * @returns The items rendered by the combobox.
 */
export function BuildNormComboboxItems(
  options: NormOption[]
): EntityComboboxItem[] {
  return options.map((option) => ({
    id: option.id,
    name: option.name,
    description: option.articleNumber,
  }))
}

/**
 * @summary
 * Appends one freshly picked norm to the attached rows.
 *
 * @remarks
 * The new row starts at `0` for every bound, which the entity
 * already accepts, so attaching a norm never blocks a submit
 * before the user typed anything.
 *
 * The norm's own corridor is copied across even though nothing
 * here can edit it, so the row is complete from the moment it
 * exists. A half-populated row would make every reader of the
 * row — the summary today, a comparison chart tomorrow — treat
 * the missing half as a real zero.
 *
 * @param allocations - Norms already attached to the entity.
 * @param option - The norm the picker is holding.
 *
 * @returns The attached rows, with the new norm at the end.
 */
export function AttachNormAllocation(
  allocations: NormPortfolioAllocation[],
  option: NormOption
): NormPortfolioAllocation[] {
  return [
    ...allocations,
    {
      normId: option.id,
      normName: option.name,
      articleNumber: option.articleNumber,
      minAllocation: "0",
      targetAllocation: "0",
      maxAllocation: "0",
      normMinAllocation: MaskPercentage(option.minAllocation),
      normTargetAllocation: MaskPercentage(
        option.targetAllocation
      ),
      normMaxAllocation: MaskPercentage(option.maxAllocation),
    },
  ]
}

/**
 * @summary
 * Detaches one norm from the entity.
 *
 * @param allocations - Norms already attached to the entity.
 * @param normId - Id of the norm to detach.
 *
 * @returns The attached rows without that norm.
 */
export function DetachNormAllocation(
  allocations: NormPortfolioAllocation[],
  normId: string
): NormPortfolioAllocation[] {
  return allocations.filter((row) => row.normId !== normId)
}

/**
 * @summary
 * Reports one edited bound of one attached norm.
 *
 * @param allocations - Norms already attached to the entity.
 * @param normId - Id of the edited norm.
 * @param field - The bound being edited.
 * @param value - The masked value of the bound.
 *
 * @returns The attached rows with that bound replaced.
 */
export function UpdateNormAllocationBound(
  allocations: NormPortfolioAllocation[],
  normId: string,
  field: NormAllocationField,
  value: string
): NormPortfolioAllocation[] {
  return allocations.map((row) =>
    row.normId === normId ? { ...row, [field]: value } : row
  )
}
