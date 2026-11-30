/**
 * @summary
 * Renders the Filters UI component.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

"use client"

import type { DateRange } from "react-day-picker"

import { EntityDateRangeFilter } from "@/presentation/parts/filters/entity-date-range"
import type { EntitySelectFilterOption } from "@/presentation/parts/filters/entity-select-filter"
import { EntitySelectFilter } from "@/presentation/parts/filters/entity-select-filter"
import { EntityDatatableToolbarSeparator } from "@/presentation/parts/components/entity-datatable-toolbar-separator"

import { PORTFOLIO_PERFORMANCE_DATATABLE } from "../settings/labels.settings"

interface PortfolioPerformanceDatatableFiltersProps {
  portfolioId: string | undefined
  dateRange: DateRange | undefined
  portfolioOptions: EntitySelectFilterOption[]
  onPortfolioChange: (value: string | undefined) => void
  onDateRangeChange: (range: DateRange | undefined) => void
}

/**
 * @summary
 * Composes the performance datatable filters.
 *
 * @remarks
 * Renders the shared select and date range filters on the
 * toolbar, narrowing the table by the portfolio and the
 * calculation period.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed performance filters.
 */
function PortfolioPerformanceDatatableFilters({
  portfolioId,
  dateRange,
  portfolioOptions,
  onPortfolioChange,
  onDateRangeChange,
}: PortfolioPerformanceDatatableFiltersProps) {
  return (
    <>
      <EntitySelectFilter
        value={portfolioId}
        onChange={onPortfolioChange}
        options={portfolioOptions}
        placeholder={
          PORTFOLIO_PERFORMANCE_DATATABLE.FILTER_PORTFOLIO_PLACEHOLDER
        }
        label={
          PORTFOLIO_PERFORMANCE_DATATABLE.FILTER_PORTFOLIO_LABEL
        }
      />
      <EntityDatatableToolbarSeparator />
      <EntityDateRangeFilter
        value={dateRange}
        onChange={onDateRangeChange}
        placeholder={
          PORTFOLIO_PERFORMANCE_DATATABLE.FILTER_DATE_PLACEHOLDER
        }
      />
    </>
  )
}

export { PortfolioPerformanceDatatableFilters }
