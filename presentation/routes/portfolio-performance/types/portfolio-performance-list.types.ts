import type { EntitySelectFilterOption } from "@/presentation/parts/filters/entity-select-filter"

/**
 * @summary
 * Display data resolved for a performance row.
 *
 * @author Moisés Reis
 *
 * @date 2026-09-26
 */
export interface PortfolioPerformanceRowLookup {
  // Portfolio name shown as the row title.
  portfolioName: string
  // Portfolio acronym shown as the row subtitle.
  portfolioAcronym: string
}

// Lookups consumed by the performance datatable.
export interface PortfolioPerformanceLookups {
  rows: Record<string, PortfolioPerformanceRowLookup>
  portfolioOptions: EntitySelectFilterOption[]
}
