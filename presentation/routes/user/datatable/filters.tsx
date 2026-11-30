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
import { USER_DATATABLE } from "@/presentation/routes/user/settings/labels.settings"

interface UserDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the user datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar, narrowing the
 * table by the user name or email.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed user filters.
 */
function UserDatatableFilters({
  query,
  onQueryChange,
}: UserDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={USER_DATATABLE.FILTER_SEARCH_PLACEHOLDER}
    />
  )
}

export { UserDatatableFilters }
