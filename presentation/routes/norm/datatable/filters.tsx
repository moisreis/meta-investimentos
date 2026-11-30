/**
 * @summary
 * Renders the Filters UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import { EntitySearchFilter } from "@/presentation/parts/filters/entity-search"
import { NORM_DATATABLE } from "@/presentation/routes/norm/settings/labels.settings"

interface NormDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the norm datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar. The query
 * narrows the rows by norm name.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed norm filters.
 */
function NormDatatableFilters({
  query,
  onQueryChange,
}: NormDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={NORM_DATATABLE.FILTER_SEARCH_PLACEHOLDER}
    />
  )
}

export { NormDatatableFilters }
