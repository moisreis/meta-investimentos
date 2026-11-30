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
import { CHECKING_ACCOUNT_DATATABLE } from "@/presentation/routes/checking-account/settings/labels.settings"

interface CheckingAccountDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the checking account datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar, narrowing the
 * table by the bank account label, the balance date or the
 * value.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed checking account filters.
 */
function CheckingAccountDatatableFilters({
  query,
  onQueryChange,
}: CheckingAccountDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={
        CHECKING_ACCOUNT_DATATABLE.FILTER_SEARCH_PLACEHOLDER
      }
    />
  )
}

export { CheckingAccountDatatableFilters }
