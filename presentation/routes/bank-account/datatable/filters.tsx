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
import { BANK_ACCOUNT_DATATABLE } from "@/presentation/routes/bank-account/settings/labels.settings"

interface BankAccountDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the bank account datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar, narrowing the
 * table by the portfolio, bank, agency or account number.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed bank account filters.
 */
function BankAccountDatatableFilters({
  query,
  onQueryChange,
}: BankAccountDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={
        BANK_ACCOUNT_DATATABLE.FILTER_SEARCH_PLACEHOLDER
      }
    />
  )
}

export { BankAccountDatatableFilters }
