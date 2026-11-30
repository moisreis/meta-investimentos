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
import { BANK_DATATABLE } from "@/presentation/routes/bank/settings/labels.settings"

interface BankDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the bank datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar, narrowing the
 * table by the bank name.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed bank filters.
 */
function BankDatatableFilters({
  query,
  onQueryChange,
}: BankDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={BANK_DATATABLE.FILTER_SEARCH_PLACEHOLDER}
    />
  )
}

export { BankDatatableFilters }
