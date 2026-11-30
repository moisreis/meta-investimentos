/**
 * @summary
 * Executes the List Bank Accounts use case.
 *
 * @author Moisés Reis
 *
 * @date 2026-11-26
 */

import { IBankAccount } from "@domain/bank-account/interfaces/bank-account.interface"
import type { BankAccountResponseDTO } from "../dto/bank-account-response.dto"
import { toResponseDTO } from "../mappers/bank-account.mapper"

export interface ListBankAccountsInput {
  limit?: number
  offset?: number
}

/**
 * @summary
 * Lists all registered `BankAccount` entries.
 *
 * @remarks
 * Supports optional pagination through limit and offset.
 *
 * @example
 * const ACCOUNTS = await LIST_BANK_ACCOUNTS_USE_CASE
 *   .execute({});
 */
export class ListBankAccountsUseCase {
  constructor(private bankAccountRepository: IBankAccount) {}

  /**
   * @summary
   * Fetches all bank accounts, optionally paginated.
   *
   * @remarks
   * Supports optional pagination through limit and offset.
   *
   * @param input - Pagination options.
   *
   * @returns The matching entries.
   *
   * @example
   * const ACCOUNTS = await LIST_BANK_ACCOUNTS_USE_CASE
   *   .execute({});
   */
  async execute(
    input: ListBankAccountsInput
  ): Promise<BankAccountResponseDTO[]> {
    const ACCOUNTS = await this.bankAccountRepository.findAll({
      limit: input.limit,
      offset: input.offset,
    })
    return ACCOUNTS.map(toResponseDTO)
  }
}
