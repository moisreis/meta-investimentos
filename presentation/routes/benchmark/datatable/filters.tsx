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
import { BENCHMARK_DATATABLE } from "@/presentation/routes/benchmark/settings/labels.settings"

interface BenchmarkDatatableFiltersProps {
  query: string
  onQueryChange: (query: string) => void
}

/**
 * @summary
 * Composes the benchmark datatable filters.
 *
 * @remarks
 * Renders the shared search filter on the toolbar. The query
 * narrows the rows by benchmark name.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed benchmark filters.
 */
function BenchmarkDatatableFilters({
  query,
  onQueryChange,
}: BenchmarkDatatableFiltersProps) {
  return (
    <EntitySearchFilter
      value={query}
      onChange={onQueryChange}
      placeholder={BENCHMARK_DATATABLE.FILTER_SEARCH_PLACEHOLDER}
    />
  )
}

export { BenchmarkDatatableFilters }
