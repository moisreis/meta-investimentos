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

import { POSITION_DATATABLE } from "../settings/labels.settings"

interface PositionDatatableFiltersProps {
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
 * Composes the position datatable filters.
 *
 * @remarks
 * Renders the shared select and date range filters on the
 * toolbar, narrowing the table by the portfolio, the fund and
 * the opening period.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed position filters.
 */
function PositionDatatableFilters({
  portfolioId,
  fundId,
  dateRange,
  portfolioOptions,
  fundOptions,
  onPortfolioChange,
  onFundChange,
  onDateRangeChange,
}: PositionDatatableFiltersProps) {
  return (
    <>
      <EntitySelectFilter
        value={portfolioId}
        onChange={onPortfolioChange}
        options={portfolioOptions}
        placeholder={
          POSITION_DATATABLE.FILTER_PORTFOLIO_PLACEHOLDER
        }
        label={POSITION_DATATABLE.FILTER_PORTFOLIO_LABEL}
      />
      <EntityDatatableToolbarSeparator />
      <EntitySelectFilter
        value={fundId}
        onChange={onFundChange}
        options={fundOptions}
        placeholder={POSITION_DATATABLE.FILTER_FUND_PLACEHOLDER}
        label={POSITION_DATATABLE.FILTER_FUND_LABEL}
      />
      <EntityDatatableToolbarSeparator />
      <EntityDateRangeFilter
        value={dateRange}
        onChange={onDateRangeChange}
        placeholder={POSITION_DATATABLE.FILTER_DATE_PLACEHOLDER}
      />
    </>
  )
}

export { PositionDatatableFilters }
