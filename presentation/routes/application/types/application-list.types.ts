/**
 * @summary
 * Defines the Application List view types.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { EntitySelectFilterOption } from "@/presentation/parts/filters/entity-select-filter"

/**
 * @summary
 * Display data resolved for an application row.
 */
export interface ApplicationRowLookup {
  // Position portfolio id used by the filters.
  portfolioId: string
  // Portfolio name shown as the row title.
  portfolioName: string
  // Portfolio acronym shown as the row subtitle.
  portfolioAcronym: string
  // Position fund id used by the filters.
  fundId: string
  // Fund name shown as the row title.
  fundName: string
  // Fund cnpj shown as the row subtitle.
  fundCnpj: string
  // Quota value used to create the application.
  quotaValue: string
}

// Lookups consumed by the application datatable.
export interface ApplicationLookups {
  rows: Record<string, ApplicationRowLookup>
  portfolioOptions: EntitySelectFilterOption[]
  fundOptions: EntitySelectFilterOption[]
}
