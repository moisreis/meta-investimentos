/**
 * @summary
 * Defines the Norm List view types.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { CategoryRow } from "@/presentation/types/category-row.types"

/**
 * @summary
 * Options consumed by the norm form selects.
 */
export interface NormSelectOptions {
  categories: CategoryRow[]
}

/**
 * @summary
 * Name lookups used by the norm datatable.
 */
export interface NormNameLookups {
  categories: Record<string, string>
}
