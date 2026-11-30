/**
 * @summary
 * Provides the Build Bank Row Summaries helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type {
  BankRowSummary,
  BankRowSummaryInput,
} from "../types/bank-list.types"

import type { BankRow } from "@/presentation/types/bank-row.types"

/**
 * @summary
 * Composes the derived data of the bank rows.
 *
 * @remarks
 * Merges the grouped bank account counts with the bank rows,
 * keyed by bank id. Banks without any linked account fall back
 * to a zero count.
 *
 * @param banks - The bank rows.
 * @param counts - The account counts from the service.
 *
 * @returns The summaries keyed by bank id.
 *
 * @example
 * const SUMMARIES = BuildBankRowSummaries(BANKS, COUNTS);
 */
export function BuildBankRowSummaries(
  banks: BankRow[],
  counts: BankRowSummaryInput[]
): Record<string, BankRowSummary> {
  const COUNTS_BY_BANK = new Map(
    counts.map((entry) => [entry.bankId, entry])
  )

  return Object.fromEntries(
    banks.map((bank) => [
      bank.id,
      {
        accountCount:
          COUNTS_BY_BANK.get(bank.id)?.accountCount ?? 0,
      },
    ])
  )
}
