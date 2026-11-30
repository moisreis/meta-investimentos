/**
 * @summary
 * Provides the Use Category Datatable Filters hook.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { useMemo, useState } from "react"

import type { CategoryRow } from "@/presentation/types/category-row.types"

interface UseCategoryDatatableFiltersOutput {
  query: string
  onQueryChange: (query: string) => void
  filteredCategories: CategoryRow[]
}

/**
 * @summary
 * Coordinates the category datatable filters.
 *
 * @remarks
 * Owns the search query and narrows the rows by the category
 * name before the table receives them.
 *
 * @param categories - The rows rendered by the datatable.
 *
 * @returns The filter state and the filtered rows.
 */
function useCategoryDatatableFilters(
  categories: CategoryRow[]
): UseCategoryDatatableFiltersOutput {
  const [QUERY, setQuery] = useState("")

  const FILTERED_CATEGORIES = useMemo(() => {
    const NORMALIZED = QUERY.trim().toLowerCase()

    if (!NORMALIZED) return categories

    return categories.filter((category) =>
      category.name.toLowerCase().includes(NORMALIZED)
    )
  }, [categories, QUERY])

  return {
    query: QUERY,
    onQueryChange: setQuery,
    filteredCategories: FILTERED_CATEGORIES,
  }
}

export { useCategoryDatatableFilters }
