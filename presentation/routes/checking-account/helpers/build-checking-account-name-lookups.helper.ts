/**
 * @summary
 * Provides the Build Checking Account Name Lookups helpers.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import type { BankRow } from "@/presentation/types/bank-row.types"
import type { BankAccountRow } from "@/presentation/types/bank-account-row.types"
import { FormatBankAccountFullLabel } from "@/presentation/presenters/bank-account.presenter"

import type { CheckingAccountNameLookups } from "../types/checking-account-list.types"

// Empty lookups used before the loader resolves.
export const EMPTY_CHECKING_ACCOUNT_NAME_LOOKUPS: CheckingAccountNameLookups =
  {
    bankAccounts: {},
  }

/**
 * @summary
 * Resolves the display label of a bank account from the name
 * lookups.
 *
 * @remarks
 * Returns a fallback label when the lookup is missing.
 *
 * @param names - The checking account name lookups.
 * @param bankAccountId - The id of the bank account.
 *
 * @returns The resolved label.
 *
 * @example
 * const LABEL = ResolveBankAccountLabel(NAMES, ID);
 */
export function ResolveBankAccountLabel(
  names: CheckingAccountNameLookups,
  bankAccountId: string
): string {
  const LOOKUP = names.bankAccounts[bankAccountId]

  if (!LOOKUP) {
    return "Conta bancária"
  }

  return FormatBankAccountFullLabel(
    LOOKUP.bankName,
    LOOKUP.agency,
    LOOKUP.accountNumber
  )
}

/**
 * @summary
 * Builds the name lookups of the checking account datatable.
 *
 * @remarks
 * Maps each bank account id to its display data so the
 * datatable
 * can resolve the bank, agency, and account columns without
 * joining tables.
 *
 * @param bankAccounts - The registered bank accounts.
 * @param banks - The registered banks.
 *
 * @returns The name lookups.
 *
 * @example
 * const NAMES = BuildCheckingAccountNameLookups(
 *   BANK_ACCOUNTS, BANKS);
 */
export function BuildCheckingAccountNameLookups(
  bankAccounts: BankAccountRow[],
  banks: BankRow[]
): CheckingAccountNameLookups {
  const BANK_NAMES = Object.fromEntries(
    banks.map((bank) => [bank.id, bank.name])
  )

  return {
    bankAccounts: Object.fromEntries(
      bankAccounts.map((account) => [
        account.id,
        {
          bankName: BANK_NAMES[account.bankId] ?? "Banco",
          agency: account.agency,
          accountNumber: account.accountNumber,
        },
      ])
    ),
  }
}
