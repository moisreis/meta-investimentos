/**
 * @summary
 * Provides the Build Bank Account Name Lookups helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BankRow } from "@/presentation/types/bank-row.types"
import type { BankAccountRow } from "@/presentation/types/bank-account-row.types"
import type { PortfolioRow } from "@/presentation/types/portfolio-row.types"

import type { BankAccountNameLookups } from "../types/bank-account-list.types"

// Empty lookups used before the loader resolves.
export const EMPTY_BANK_ACCOUNT_NAME_LOOKUPS: BankAccountNameLookups =
  {
    bankAccounts: {},
  }

/**
 * @summary
 * Builds the name lookups of the bank account datatable.
 *
 * @remarks
 * Maps each bank account id to its display data so the
 * datatable
 * can resolve the portfolio name, the portfolio acronym and the
 * bank columns without joining tables.
 *
 * @param bankAccounts - The registered bank accounts.
 * @param banks - The registered banks.
 * @param portfolios - The registered portfolios.
 *
 * @returns The name lookups.
 *
 * @example
 * const NAMES = BuildBankAccountNameLookups(
 *   BANK_ACCOUNTS, BANKS, PORTFOLIOS);
 */
export function BuildBankAccountNameLookups(
  bankAccounts: BankAccountRow[],
  banks: BankRow[],
  portfolios: PortfolioRow[]
): BankAccountNameLookups {
  const BANK_NAMES = Object.fromEntries(
    banks.map((bank) => [bank.id, bank.name])
  )

  const PORTFOLIO_BY_ID = Object.fromEntries(
    portfolios.map((portfolio) => [portfolio.id, portfolio])
  )

  return {
    bankAccounts: Object.fromEntries(
      bankAccounts.map((account) => [
        account.id,
        {
          portfolioName:
            PORTFOLIO_BY_ID[account.portfolioId]?.name ??
            "Carteira",
          portfolioAcronym:
            PORTFOLIO_BY_ID[account.portfolioId]?.acronym ?? "",
          bankName: BANK_NAMES[account.bankId] ?? "Banco",
        },
      ])
    ),
  }
}
