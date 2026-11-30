/**
 * @summary
 * Provides the Build Category Row Summaries helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { CategoryRow } from "@/presentation/types/category-row.types"

import type {
  CategoryRowSummary,
  CategoryRowSummaryInput,
} from "../types/category-list.types"

/**
 * @summary
 * Composes the derived data of the category rows.
 *
 * @remarks
 * Merges the grouped fund counts with the category rows, keyed
 * by category id. Categories without any linked fund fall back
 * to a zero count.
 *
 * @param categories - The category rows.
 * @param counts - The fund counts from the service.
 *
 * @returns The summaries keyed by category id.
 *
 * @example
 * const SUMMARIES = BuildCategoryRowSummaries(
 *   CATEGORIES, COUNTS);
 */
export function BuildCategoryRowSummaries(
  categories: CategoryRow[],
  counts: CategoryRowSummaryInput[]
): Record<string, CategoryRowSummary> {
  const COUNTS_BY_CATEGORY = new Map(
    counts.map((entry) => [entry.categoryId, entry])
  )

  return Object.fromEntries(
    categories.map((category) => [
      category.id,
      {
        fundCount:
          COUNTS_BY_CATEGORY.get(category.id)?.fundCount ?? 0,
      },
    ])
  )
}
