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
import { STATEMENT_DATATABLE } from "@/presentation/routes/statement/settings/labels.settings"

interface StatementDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the statement datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar. The query
 * narrows the table by the portfolio acronym or name.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed statement filters.
 */
function StatementDatatableFilters({
  query,
  onQueryChange,
}: StatementDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={STATEMENT_DATATABLE.FILTER_SEARCH_PLACEHOLDER}
    />
  )
}

export { StatementDatatableFilters }
