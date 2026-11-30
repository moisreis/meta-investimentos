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

import { APPLICATION_DATATABLE } from "../settings/labels.settings"

interface ApplicationDatatableFiltersProps {
  portfolioId: string | undefined
  fundId: string | undefined
  dateRange: DateRange | undefined
  portfolioOptions: EntitySelectFilterOption[]
  fundOptions: EntitySelectFilterOption[]
  onPortfolioChange: (value: string | undefined) => void
  onFundChange: (value: string | undefined) => void
  onDateRangeChange: (range: DateRange | undefined) => void
}

/**
 * @summary
 * Composes the application datatable filters.
 *
 * @remarks
 * Renders the shared select and date range filters on the
 * toolbar, narrowing the table by the portfolio, the fund and
 * the application period.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed application filters.
 */
function ApplicationDatatableFilters({
  portfolioId,
  fundId,
  dateRange,
  portfolioOptions,
  fundOptions,
  onPortfolioChange,
  onFundChange,
  onDateRangeChange,
}: ApplicationDatatableFiltersProps) {
  return (
    <>
      <EntitySelectFilter
        value={portfolioId}
        onChange={onPortfolioChange}
        options={portfolioOptions}
        placeholder={
          APPLICATION_DATATABLE.FILTER_PORTFOLIO_PLACEHOLDER
        }
        label={APPLICATION_DATATABLE.FILTER_PORTFOLIO_LABEL}
      />
      <EntityDatatableToolbarSeparator />
      <EntitySelectFilter
        value={fundId}
        onChange={onFundChange}
        options={fundOptions}
        placeholder={
          APPLICATION_DATATABLE.FILTER_FUND_PLACEHOLDER
        }
        label={APPLICATION_DATATABLE.FILTER_FUND_LABEL}
      />
      <EntityDatatableToolbarSeparator />
      <EntityDateRangeFilter
        value={dateRange}
        onChange={onDateRangeChange}
        placeholder={
          APPLICATION_DATATABLE.FILTER_DATE_PLACEHOLDER
        }
      />
    </>
  )
}

export { ApplicationDatatableFilters }
