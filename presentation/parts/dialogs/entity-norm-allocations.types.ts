/**
 * @summary
 * Declares the Entity Norm Allocations contract.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type {
  NormOption,
  NormPortfolioAllocation,
} from "@/presentation/types/norms-portfolio.types"

/**
 * @remarks
 * A part is rendered by many screens and cannot own a route, so
 * every string reaches it through props. The two formatters are
 * the only copy that depends on a value: the heading of the
 * summary under the trigger, and the bounds of one row.
 */
export interface EntityNormAllocationsCopy {
  // Label of the trigger that opens the dialog.
  TRIGGER_LABEL: string

  // Header of the dialog.
  TITLE: string
  DESCRIPTION: string

  // Picker that chooses the norm to attach next.
  SEARCH_PLACEHOLDER: string
  SEARCH_EMPTY_LABEL: string
  ADD_LABEL: string

  // Copy of the two empty states: nothing picked yet, and
  // every available norm already attached.
  EMPTY_TITLE: string
  EMPTY_DESCRIPTION: string
  EXHAUSTED_LABEL: string

  // Heading of the attached norms inside the dialog.
  ATTACHED_TITLE: (count: number) => string

  // Remove affordance of one attached norm.
  REMOVE_LABEL: string

  // Field labels of the three bounds.
  MIN_LABEL: string
  TARGET_LABEL: string
  MAX_LABEL: string

  // Qualifier shown under the norm name.
  ARTICLE_PREFIX: string

  // Footer actions.
  CANCEL_LABEL: string
  CONFIRM_LABEL: string

  // Heading and row text of the summary under the trigger.
  SUMMARY_TITLE: (count: number) => string
  SUMMARY_BOUNDS: (row: NormPortfolioAllocation) => string
}

export interface EntityNormAllocationsProps {
  // The norms already attached to the entity, each with
  // its own bounds.
  allocations: NormPortfolioAllocation[]

  // Reports the whole list back, so the owning form keeps
  // the norms in its own state like any other field.
  onAllocationsChange: (
    allocations: NormPortfolioAllocation[]
  ) => void

  // The norms the picker may still offer. A norm already
  // attached is filtered out, so a bound can never be
  // entered twice.
  options: NormOption[]

  // Copy of every string the dialog renders.
  copy: EntityNormAllocationsCopy

  // Message reported by the form schema when the bounds of
  // one norm are out of order.
  error?: string

  // Blocks every interaction while the form is submitting.
  disabled?: boolean
}
