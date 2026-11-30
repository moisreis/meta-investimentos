/**
 * @summary
 * Defines the Fund List view types.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BankRow } from "@/presentation/types/bank-row.types"
import type { BenchmarkRow } from "@/presentation/types/benchmark-row.types"
import type { CategoryRow } from "@/presentation/types/category-row.types"
import type { NormRow } from "@/presentation/types/norm-row.types"

/**
 * @summary
 * Options consumed by the fund form selects.
 */
export interface FundFormSelectOptions {
  banks: BankRow[]
  benchmarks: BenchmarkRow[]
  norms: NormRow[]
  categories: CategoryRow[]
}

/**
 * @summary
 * Counts of one fund row, as resolved by the service.
 *
 * @remarks
 * The raw count carries the fund id, because it arrives keyed by
 * the database row rather than by the screen row.
 */
export interface FundRowSummaryInput {
  fundId: string

  // Positions linked to the fund.
  positionCount: number
}

/**
 * @summary
 * Derived data rendered on a fund row.
 */
export interface FundRowSummary {
  // Positions linked to the fund.
  positionCount: number
}

/**
 * @summary
 * Name lookups used by the fund datatable.
 */
export interface FundNameLookups {
  banks: Record<string, string>
  benchmarks: Record<string, string>
  norms: Record<string, string>
  categories: Record<string, string>
}
