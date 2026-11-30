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

import { POSITION_PERFORMANCE_DATATABLE } from "../settings/labels.settings"

interface PositionPerformanceDatatableFiltersProps {
  positionId: string | undefined
  dateRange: DateRange | undefined
  positionOptions: EntitySelectFilterOption[]
  onPositionChange: (value: string | undefined) => void
  onDateRangeChange: (range: DateRange | undefined) => void
}

/**
 * @summary
 * Composes the position performance datatable filters.
 *
 * @remarks
 * Renders the shared select and date range filters on the
 * toolbar, narrowing the table by the position and the
 * calculation period.
 *
 * @param props - The filter state and handlers.
 *
 * @returns The composed position performance filters.
 */
function PositionPerformanceDatatableFilters({
  positionId,
  dateRange,
  positionOptions,
  onPositionChange,
  onDateRangeChange,
}: PositionPerformanceDatatableFiltersProps) {
  return (
    <>
      <EntitySelectFilter
        value={positionId}
        onChange={onPositionChange}
        options={positionOptions}
        placeholder={
          POSITION_PERFORMANCE_DATATABLE.FILTER_POSITION_PLACEHOLDER
        }
        label={
          POSITION_PERFORMANCE_DATATABLE.FILTER_POSITION_LABEL
        }
      />
      <EntityDatatableToolbarSeparator />
      <EntityDateRangeFilter
        value={dateRange}
        onChange={onDateRangeChange}
        placeholder={
          POSITION_PERFORMANCE_DATATABLE.FILTER_DATE_PLACEHOLDER
        }
      />
    </>
  )
}

export { PositionPerformanceDatatableFilters }
